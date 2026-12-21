import styles from './GalleryPage.module.css'

import { useNavigate } from 'react-router-dom'

import SavedGradient from '../../components/SavedGradient/SavedGradient'

import type { TCategory } from '../../types/gradient'
import useSavedGradients from '../../hooks/useSavedGradients'

const CATEGORIES: { value: TCategory; label: string }[] = [
	{value: 'all', label: 'All'},
	{value: 'warm', label: 'Warm'},
	{value: 'cool', label: 'Cool'},
	{value: 'pastel', label: 'Pastel'},
	{value: 'dark', label: 'Dark'}
];

export default function GalleryPage()
{
	const { saved, visible, query, setQuery, category, setCategory, remove } = useSavedGradients();

	const navigate = useNavigate();

	return (
		<section>
			{
				saved.length === 0 &&
				<div className = {styles.emptyGallery}>
					<p>Empty for now</p>
					<p>Create your first gradient, and it will appear here.</p>
					<button
						type = "button"
						onClick = {() => navigate('/')}
						className={styles.openBtn}
					>
						Open generator
					</button>
				</div>
			}
			{
				saved.length !== 0 &&
				<>
					<h2 className = {styles.header}>Your collection</h2>
					<p className = {styles.savedCount}>{`Gradients saved: ${saved.length}`}</p>
					<div className = {styles.search}>
						<input
							type="text"
							placeholder = 'Search by color'
							value = {query}
							onChange = {e => setQuery(e.target.value)}
						/>

						<div
							role = "group"
							aria-label = "Categories"
							className = {styles.filters}
						>
							{
								CATEGORIES.map(c => (
									<button
										key = {c.value}
										type = "button"
										aria-pressed = {category === c.value}
										onClick = {() => setCategory(c.value)}
										className = {`${styles.filter} ${category === c.value ? styles.selected : ''}`}
									>
										{c.label}
									</button>
								))
							}
						</div>
					</div>
					<div className = {styles.gradientsWrapper}>
						{ visible.length === 0 && <p className = {styles.notFound}>Nothing found.</p> }
						{ visible.length !== 0 && <p className = {styles.found}>{`Found ${visible.length} ${visible.length === 1 ? 'gradient' : 'gradients'}`}</p> }
						<div className = {styles.gradients}>							
							{
								visible.map(gradient => (
									<SavedGradient
										key = {gradient.id}
										name = {`${gradient.color1} · ${gradient.color2}`}
										gradient = {`linear-gradient(${gradient.angle}deg, ${gradient.color1} ${gradient.transition}%, ${gradient.color2} 100%)`}
										onRemove = {() => remove(gradient.id)}
										className = {styles.gradient}
									/>
								))
							}
						</div>
					</div>
				</>
			}
		</section>
	);
}