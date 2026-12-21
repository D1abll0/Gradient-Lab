export interface IHSVA
{
	hue: number;
	saturation: number;
	brightness: number;
	alpha: number;
};

function toHex8Bit(number: number)
{
	return (number & 0xff).toString(16).padStart(2, '0').toUpperCase();
}

export function rgba2hex(r: number, g: number, b: number, a: number)
{
	const rgbHex = `#${toHex8Bit(r)}${toHex8Bit(g)}${toHex8Bit(b)}`;
	if(a === 1.0) return rgbHex;
	return `${rgbHex}${toHex8Bit(Math.floor(a * 255))}`;
}

function channelToHex(value: number): string {
	return Math.round(value * 255)
		.toString(16)
		.padStart(2, '0');
}

export function hsv2hex(hue: number, saturation: number, value: number, alpha: number = 1): string
{
	const chroma = value * saturation;
	const hueSector = hue / 60;
	const secondComponent = chroma * (1 - Math.abs((hueSector % 2) - 1));
	const matchValue = value - chroma;

	let red = 0;
	let green = 0;
	let blue = 0;

	if(hueSector >= 0 && hueSector < 1) [red, green, blue] = [chroma, secondComponent, 0];
	else if (hueSector >= 1 && hueSector < 2) [red, green, blue] = [secondComponent, chroma, 0];
	else if (hueSector >= 2 && hueSector < 3) [red, green, blue] = [0, chroma, secondComponent];
	else if (hueSector >= 3 && hueSector < 4) [red, green, blue] = [0, secondComponent, chroma];
	else if (hueSector >= 4 && hueSector < 5) [red, green, blue] = [secondComponent, 0, chroma];
	else [red, green, blue] = [chroma, 0, secondComponent];

	const hexRed = channelToHex(red + matchValue);
	const hexGreen = channelToHex(green + matchValue);
	const hexBlue = channelToHex(blue + matchValue);
	const hexAlpha = alpha < 1 ? channelToHex(alpha) : '';

	return `#${hexRed}${hexGreen}${hexBlue}${hexAlpha}`;
}

export function hex2hsv(hex: string): IHSVA
{
	hex = hex.replace(/^#/, '');
	if(hex.length === 3) hex = hex.split('').map(c => c + c).join('');

	const r = parseInt(hex.slice(0, 2), 16) / 255;
	const g = parseInt(hex.slice(2, 4), 16) / 255;
	const b = parseInt(hex.slice(4, 6), 16) / 255;
	const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1;

	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	const d = max - min;

	let h = 0;
	const s = max === 0 ? 0 : d / max;
	const v = max;

	if(max !== min)
	{
		switch(max)
		{
			case r: h = (g - b) / d + (g < b ? 6 : 0); break;
			case g: h = (b - r) / d + 2; break;
			case b: h = (r - g) / d + 4; break;
		}
		h *= 60;
	}

	return { hue: Math.round(h), saturation: s, brightness: v, alpha: a };
}

function _random(a: number, b: number)
{
	const _a = Math.ceil(a);
	const _b = Math.floor(b);
	return Math.floor(Math.random() * (_b - _a) + _a);
}

export function getRandomIntInclusive(a: number, b: number)
{
	return _random(a, b + 1);
}

export function getRandomInt(a: number, b: number)
{
	return _random(a, b);
}