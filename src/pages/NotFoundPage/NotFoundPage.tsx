import styles from './NotFoundPage.module.css'

import { useNavigate } from 'react-router-dom'

export default function NotFoundPage()
{
	const navigate = useNavigate();

	return (
		<section className = {styles.pageContent}>
			<h1>404</h1>
			<p>This page does not exist. Perhaps the gradient has drifted in a different direction.</p>
			<button type = "button" onClick = {() => navigate('/')}>Back to home page</button>
		</section>
	);
}