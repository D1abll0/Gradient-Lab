import styles from './Header.module.css'

import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

import { Menu } from '../icons'

const links: { to: string, label: string }[] = [
	{ to: '/', label: 'Generator' },
	{ to: '/gallery', label: 'Gallery' },
	{ to: '/presets', label: 'Presets' },
	{ to: '/guide', label: 'Guide' },
	{ to: '/about', label: 'About' },
];

export default function Header()
{
	const [open, setOpen] = useState(false);

	return (
		<header className = {styles.header}>
			<Link
				to = "/"
				onClick = {() => setOpen(false)}
				className = {styles.logo}
			>
				GradientLab
			</Link>

			<button
				type = "button"
				aria-label = "Menu"
				aria-expanded = {open}
				aria-controls = "site-nav"
				onClick = {() => setOpen(open => !open)}
				className = {styles.burger}
			>
				<Menu />
			</button>

			<nav id = "site-nav" className = {`${styles.nav} ${open ? styles.open : ''}`}>
				{
					links.map(link => (
						<NavLink
							key = {link.to}
							to = {link.to}
							end = {link.to === '/'}
							onClick = {() => setOpen(false)}
							className={({ isActive }) => (isActive ? styles.active : styles.link)}
						>
							{link.label}
						</NavLink>
					))
				}
			</nav>
		</header>
	);
}