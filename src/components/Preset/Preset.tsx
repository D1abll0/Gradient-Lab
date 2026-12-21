import styles from './Preset.module.css'

import type { CSSProperties } from 'react'

import type { TCategory } from '../../types/gradient'

export interface IPresetProps
{
	gradient: string;
	name: string;
	categories: Exclude<TCategory, 'all'>[];
};

export default function Preset({ gradient, name, categories }: IPresetProps)
{
	return (
		<article className = {styles.preset}>
			<div
				style = {{ '--overlay-gradient': gradient } as CSSProperties}
				className = {styles.gradient}
			>
			</div>
			<h3 className = {styles.name}>{name}</h3>
			<p className = {styles.categories}>{categories.join(' · ')}</p>
		</article>
	);
}