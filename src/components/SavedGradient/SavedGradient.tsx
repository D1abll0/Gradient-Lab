import styles from './SavedGradient.module.css'

import { useState } from 'react'
import type { CSSProperties } from 'react'

import useCopy from '../../hooks/useCopy'

const swatches: Record<string, string> = {
	dark: '#000000',
	light: '#FFFFFF',
	checker: 'var(--checker-8)'
};

interface ISavedGradientProps
{
	name: string;
	gradient: string;
	onRemove: () => void;
	className?: string;
};

export default function SavedGradient({ name, gradient, onRemove, className = '' }: ISavedGradientProps)
{
	const [bg, setBg] = useState('var(--checker-16)');
	const { copied, copy } = useCopy(gradient);

	const handleClick = (key: string) =>
	{
		if(key === 'checker') setBg('var(--checker-16)');
 		else setBg(swatches[key]);
	};

	return (
		<div
			style = {{ '--overlay-gradient': gradient, '--card-bg': bg } as CSSProperties}
			className = {`${styles.card} ${className}`}
		>
			<button
				type = "button"
				aria-label = "Copy CSS"
				onClick = {copy}
				className = {styles.name}
			>
				{copied ? 'copied' : name}
			</button>
			
			<div className = {styles.controls}>
				<div className = {styles.swatches}>
					{
						Object.keys(swatches).map(key => (
							<button
								key = {key}
								type = "button"
								aria-label = {`Background: ${key}`}
								className = {styles.swatch}
								style = {{ background: swatches[key] }}
								onClick = {() => handleClick(key)}
							>
							</button>
						))
					}
				</div>

				<button type = "button" onClick = {onRemove} className = {styles.remove}>remove</button>
			</div>
		</div>
	);
}