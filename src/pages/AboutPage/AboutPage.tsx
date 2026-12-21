import styles from './AboutPage.module.css'

import { useNavigate } from 'react-router-dom'

export default function AboutPage()
{
	const navigate = useNavigate();
	
	return (
		<section className = {styles.pageContent}>
			<h1>Gradient Lab came about when we got tired of picking colors by hand.</h1>
			<div className = {styles.section1}>
				<div>
					<h2>No registration required</h2>
					<p>Open it and start working right away.</p>
				</div>
				<div>
					<h2>Code in one click</h2>
					<p>CSS can be copied with a single button.</p>
				</div>
				<div>
					<h2>Works offline</h2>
					<p>Saved items are available offline.</p>
				</div>
			</div>
			<div className = {styles.section2}>
				<h2>Ready to give it a try?</h2>
				<button
					type = "button"
					onClick = {() => navigate('/')}
				>
					Try the generator
				</button>
			</div>
		</section>
	);
}