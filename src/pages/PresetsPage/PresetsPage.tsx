import styles from './PresetsPage.module.css'

import Preset from '../../components/Preset/Preset'
import type  { IPresetProps } from '../../components/Preset/Preset'

const PRESETS: IPresetProps[] = [
	{ name: 'Northern Light', gradient: 'linear-gradient(135deg, #0B3D91, #1D9E75)', categories: ['cool', 'dark'] },
	{ name: 'Morning Coffee', gradient: 'linear-gradient(135deg, #FAC775, #D85A30)', categories: ['warm'] },
	{ name: 'Carpathian Dusk', gradient: 'linear-gradient(160deg, #7A5CFF, #D85A30)', categories: ['warm', 'dark'] },
	{ name: 'Metro Neon', gradient: 'linear-gradient(90deg, #FF6B4A, #7A5CFF)', categories: ['dark'] },
	{ name: 'Mint Mist', gradient: 'linear-gradient(120deg, #9FE1CB, #085041)', categories: ['pastel', 'cool'] },
	{ name: 'Sand and Sea', gradient: 'linear-gradient(180deg, #FAEEDA, #378ADD)', categories: ['pastel', 'cool'] },
	{ name: 'Pastel Sky', gradient: 'linear-gradient(180deg, #EEEDFE, #AFA9EC)', categories: ['pastel'] },
	{ name: 'Ember', gradient: 'linear-gradient(90deg, #EF9F27, #D4537E)', categories: ['warm'] },
	{ name: 'Deep Ocean', gradient: 'linear-gradient(160deg, #0E0E12, #0B3D91)', categories: ['dark', 'cool'] },
	{ name: 'Peach Cream', gradient: 'linear-gradient(135deg, #FFE7D6, #FFB38A)', categories: ['pastel', 'warm'] },
	{ name: 'Forest Glow', gradient: 'linear-gradient(135deg, #0F3D2E, #1D9E75)', categories: ['dark', 'cool'] },
	{ name: 'Violet Night', gradient: 'linear-gradient(135deg, #17171F, #7A5CFF)', categories: ['dark', 'cool'] },
];


export default function PresetsPage()
{
	return (
		<section>
			<h1 className = {styles.header}>Ready-made presets</h1>
			<p className = {styles.description}>Twelve collections for backgrounds, cards, and headings.</p>
			<div className = {styles.presetItems}>
				{
					PRESETS.map(preset => (
						<Preset
							key = {preset.name}
							gradient = {preset.gradient}
							name = {preset.name}
							categories = {preset.categories}
						/>
					))
				}
			</div>
		</section>
	);
}