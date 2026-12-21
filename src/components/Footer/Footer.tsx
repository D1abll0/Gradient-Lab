import styles from './Footer.module.css'

export default function Footer()
{
	return (
		<footer className = {styles.footer}>
			<h2>GradientLab</h2>
			<p>{`© ${(new Date()).getFullYear()} · GitHub`}</p>
		</footer>
	);
}