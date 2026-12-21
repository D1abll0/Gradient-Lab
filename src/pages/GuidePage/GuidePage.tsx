import styles from './GuidePage.module.css'

const SECTIONS = [
	{
		id: 'linear-gradient',
		title: 'linear-gradient',
		text: 'A linear gradient follows a straight line at a specified angle.',
		code: 'background: linear-gradient(135deg, #FF6B4A, #7A5CFF);',
	},
	{
		id: 'radial-gradient',
		title: 'radial-gradient',
		text: 'A radial gradient radiates from the center.',
		code: 'background: radial-gradient(circle at top, #7A5CFF, #0E0E12);',
	},
	{
		id: 'transition-points',
		title: 'Transition points',
		text: 'The percentage after a color sets where it ends along the gradient line.',
		code: 'background: linear-gradient(135deg, #FF6B4A 50%, #7A5CFF 100%);',
	},
	{
		id: 'gradient-text',
		title: 'Gradient text',
		text: 'Clip a gradient to the text shape with background-clip.',
		code: 'background: linear-gradient(135deg, #FF6B4A, #7A5CFF);\n-webkit-background-clip: text;\nbackground-clip: text;\ncolor: transparent;',
	},
];


export default function GuidePage()
{
	return (
		<section className = {styles.pageContent}>
			<nav className = {styles.navigation}>
				{
					SECTIONS.map(section => (
						<a key = {section.id} href = {`#${section.id}`}>{section.title}</a>
					))
				}
			</nav>
			<article className = {styles.content}>
				<h1 className = {styles.title}>How to use gradients with CSS</h1>
				{
					SECTIONS.map(section => (
						<div
							key = {section.id}
							id = {section.id}
							className = {styles.section}
						>
							<h2>{section.title}</h2>
							<p>{section.text}</p>
							<pre className = {styles.code}>{section.code}</pre>
						</div>
					))
				}
			</article>
		</section>
	);
}