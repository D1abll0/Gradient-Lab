import styles from './Slider.module.css'

import type { CSSProperties } from 'react'

interface ISliderProps
{
	min?: number;
	max?: number;
	step?: number;
	value: number;
	onChange: (value: number) => void;
};

export default function Slider({ min = 0, max = 100, step = 1, value, onChange }:ISliderProps)
{
	if(value < min) value = min;

	const range = max - min;
	const percentage = range === 0 ? 0 : Math.min(100, Math.max(0, ((value - min) / range) * 100));

	return (
		<div
			style = {{'--percentage': `${percentage}%`} as CSSProperties}
			className={`${styles.sliderWrapper}`}
		>
			<input
				type="range" 
				min = {min} 
				max = {max} 
				step = {step} 
				value = {value} 
				onChange={e => onChange(Number(e.target.value))}
			/>
		</div>
	);
}