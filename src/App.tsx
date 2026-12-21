import styles from './App.module.css'

import { Outlet } from 'react-router-dom'

import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'

export default function App()
{
	return (
		<>
			<Header />
			<main className = {styles.main}>
				<Outlet />
			</main>
			<Footer />
		</>
	);
}