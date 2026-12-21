export interface IGradient
{
	id: string;
	name: string;
	color1: string;
	color2: string;
	angle: number;
	transition: number;
};

export type TNewGradient = Omit<IGradient, 'id'>;

export type TCategory = 'all' | 'warm' | 'cool' | 'pastel' | 'dark';