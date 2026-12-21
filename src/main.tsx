import './index.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import App from './App.tsx'
import GeneratorPage from './pages/GeneratorPage/GeneratorPage'
import GalleryPage from './pages/GalleryPage/GalleryPage'
import PresetsPage from './pages/PresetsPage/PresetsPage'
import GuidePage from './pages/GuidePage/GuidePage'
import AboutPage from './pages/AboutPage/AboutPage'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<BrowserRouter>
			<Routes>
				<Route element = {<App />} >
					<Route path = "/" element = {<GeneratorPage />} ></Route>
					<Route path = "/gallery" element = {<GalleryPage />} ></Route>
					<Route path = "/presets" element = {<PresetsPage />} ></Route>
					<Route path = "/guide" element = {<GuidePage />} ></Route>
					<Route path = "/about" element = {<AboutPage />} ></Route>
					<Route path = "*" element = {<NotFoundPage />} ></Route>
				</Route>
			</Routes>
		</BrowserRouter>
	</StrictMode>
)