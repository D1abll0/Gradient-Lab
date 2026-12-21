import { useEffect } from 'react'
import type { RefObject } from 'react'

export default function useClickOutside(ref: RefObject<HTMLElement | null>, cb: () => void)
{
	useEffect(() =>
	{
		const listener = (e: Event) =>
		{
			if(!ref.current || ref.current.contains(e.target as Node)) return;
			cb();
		};

		document.addEventListener('mousedown', listener);
		document.addEventListener('touchstart', listener);

		return() => {
			document.removeEventListener('mousedown', listener);
			document.removeEventListener('touchstart', listener);
		}
	}, [ref, cb]);
}