import { hex2hsv } from './utils'
import type { IGradient, TCategory } from '../types/gradient'

const LS_KEY = 'gradient-lab:saves';

export function loadGradients(): IGradient[]
{
	try
	{
		const data = localStorage.getItem(LS_KEY) ?? '[]';
		const saves = JSON.parse(data);

		if(!Array.isArray(saves)) return [];
		const result = [];
		for(const save of saves)
		{
			if(!save.color1 || !save.color2 || !save.angle || !save.transition) continue;
			result.push({
				id: save.id ?? crypto.randomUUID(),
				name: save.name ?? '',
				color1: save.color1,
				color2: save.color2,
				angle: save.angle,
				transition: save.transition
			});
		}
		return result;

	}
	catch { return []; }
}

export function saveGradients(gradients: IGradient[])
{
	try { localStorage.setItem(LS_KEY, JSON.stringify(gradients)); }
	catch{ /**/ }
}

export function toCss(color1: string, color2: string, angle: number, transition: number)
{
	return `linear-gradient(${angle}deg, ${color1} ${transition}%, ${color2} 100%)`;
}

export function getCategory(gradient: IGradient): Exclude<TCategory, 'all'>
{
	const color1 = hex2hsv(gradient.color1);
	const color2 = hex2hsv(gradient.color2);

	if (color1.brightness < 0.25 && color2.brightness < 0.25) return 'dark';
	if (color1.saturation < 0.35 && color1.brightness > 0.8) return 'pastel';
	return (color1.hue <= 60 || color1.hue >= 300) ? 'warm' : 'cool';
}

export function filterGradients(gradiens: IGradient[], query: string, category: TCategory)
{
	const q = query.trim().toLowerCase();
	return gradiens.filter(gradient =>
	{
		if(category !== 'all' && getCategory(gradient) !== category) return false;
		if(!q) return true;
		return (
			gradient.name?.toLowerCase().includes(q) ||
			gradient.color1.toLowerCase().includes(q) ||
			gradient.color2.toLowerCase().includes(q)
		) ?? false;
	});
}