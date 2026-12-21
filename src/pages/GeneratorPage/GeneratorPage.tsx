import styles from './GeneratorPage.module.css'

import { useState } from 'react'
import type { CSSProperties } from 'react'

import ColorPicker from '../../components/ColorPicker/ColorPicker'
import Slider from '../../components/Slider/Slider'
import SavedGradient from '../../components/SavedGradient/SavedGradient'

import useSavedGradients from '../../hooks/useSavedGradients'
import useCopy from '../../hooks/useCopy'
import { toCss } from '../../lib/gradients'
import { getRandomIntInclusive, rgba2hex } from '../../lib/utils'

export default function GeneratorPage()
{
	const { saved, save, remove } = useSavedGradients();

	const [color1, setColor1] = useState('#FF6B4A');
	const [color2, setColor2] = useState('#7A5CFF');
	const [angle, setAngle] = useState(135);
	const [transition, setTransition] = useState(50);

	const css = toCss(color1, color2, angle, transition);
	const { copied, copy } = useCopy(css);

	const handleSave = () =>
	{
		save({ name: `${color1} · ${color2}`, color1, color2, angle, transition });
	}

	const handleRandom = () =>
	{
		setColor1(rgba2hex(getRandomIntInclusive(0, 255), getRandomIntInclusive(0, 255), getRandomIntInclusive(0, 255), 1));
		setColor2(rgba2hex(getRandomIntInclusive(0, 255), getRandomIntInclusive(0, 255), getRandomIntInclusive(0, 255), 1));
		setAngle(getRandomIntInclusive(0, 360));
		setTransition(getRandomIntInclusive(0, 100));
	};

	return (
		<section>
			<div className = {styles.generator}>
				<div
					style = {{'--overlay-gradient': css} as CSSProperties}
					className = {`${styles.preview}`}
				></div>
				<div className = {styles.panel}>
					
					<div className = {styles.colors}>
						<div className = {styles.field}>
							<ColorPicker hexColor = {color1} onChange = {setColor1} />
							<div className = {styles.label}>Color 1</div>
						</div>
						<div className = {styles.field}>
							<ColorPicker hexColor = {color2} onChange = {setColor2} />
							<div className = {styles.label}>Color 2</div>
						</div>
					</div>

					<div className = {styles.control}>
						<span className = {styles.label}>{`Angle · ${angle}°`}</span>
						<Slider min = {0} max = {360} step = {1} value = {angle} onChange = {value => setAngle(Math.round(value))} />
					</div>

					<div className = {styles.control}>
						<span className = {styles.label}>{`Transition point · ${transition}%`}</span>
						<Slider min = {0} max = {100} step = {1} value = {transition} onChange = {value => setTransition(Math.round(value))} />
					</div>

					<div className = {styles.buttons}>
						<button
							type = "button"
							onClick = {handleSave}
							className = {`${styles.btn} ${styles.save}`}
						>
							Save
						</button>
						<button
							type = "button"
							onClick = {handleRandom}
							className = {`${styles.btn} ${styles.random}`}
						>
							Random
						</button>
						<button
							type = "button"
							onClick = {copy}
							className = {`${styles.btn} ${styles.copy}`}
						>
							{copied ? 'Copied' : 'Copy CSS'}
						</button>
					</div>
				</div>
			</div>

			<div className = {styles.code}>{css}</div>

			{
				saved.length !== 0 &&
				<>
					<h2 className = {styles.sectionTitle}>Saved</h2>
					<div className = {styles.saved}>
						{
							saved.map(gradient => (
								<SavedGradient
									key = {gradient.id}
									name = {gradient.name || `${gradient.color1} · ${gradient.color2}`}
									gradient = {toCss(gradient.color1, gradient.color2, gradient.angle, gradient.transition)}
									onRemove = {() => remove(gradient.id)}
								/>
							))
						}
					</div>
				</>
			}
		</section>
	);
}