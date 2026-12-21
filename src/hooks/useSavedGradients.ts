import { useMemo, useState } from 'react'
import type { IGradient, TCategory } from '../types/gradient'
import { loadGradients, saveGradients, filterGradients } from '../lib/gradients'

export default function useSavedGradients()
{
	const [saved, setSaved] = useState<IGradient[]>(loadGradients);
	const [query, setQuery] = useState('');
	const [category, setCategory] = useState<TCategory>('all');

	const visible = useMemo(() =>
	{
		return filterGradients(saved, query, category);
	}, [saved, query, category]);

	const commit = (next: IGradient[]) =>
	{
		saveGradients(next);
		setSaved(next);
	};

	const save = (gradient: Omit<IGradient, 'id'>) =>
	{
		commit([...saved, { ...gradient, id: crypto.randomUUID() }]);
	};

	const remove = (id: string) =>
	{
		commit(saved.filter(gradient => gradient.id !== id));
	};

	return { saved, visible, query, setQuery, category, setCategory, save, remove };
}