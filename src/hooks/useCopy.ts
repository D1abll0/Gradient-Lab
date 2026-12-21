import { useCallback, useEffect, useRef, useState } from 'react'

export default function useCopy(text: string, delay: number = 1000)
{
	const [copied, setCopied] = useState(false);
	const timer = useRef<number | undefined>(undefined);

	useEffect(() =>
	{
		return () => window.clearTimeout(timer.current);
	}, []);

	const copy = useCallback(async () =>
	{
		if(!navigator.clipboard) return;
		
		await navigator.clipboard.writeText(text);

		setCopied(true);
		window.clearTimeout(timer.current);
		timer.current = window.setTimeout(() => setCopied(false), delay);
	}, [text, delay]);

	return { copied, copy };
}