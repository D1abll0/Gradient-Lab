import styles from './ColorPicker.module.css'

import { useRef, useEffect, useState, useCallback } from 'react'
import type { ChangeEvent, PointerEvent } from 'react'

import { EyeDropper } from '../icons'
import { hsv2hex, hex2hsv } from '../../lib/utils'
import useClickOutside from '../../hooks/useClickOutside'
import useCopy from '../../hooks/useCopy'

interface IColorPickerProps
{
	hexColor?: string;
	onChange: (hex: string) => void;
};

export default function ColorPicker({ hexColor = '#FFFFFF', onChange }: IColorPickerProps)
{
	const [isOpen, setOpen] = useState(false);

	const initialHsba = hexColor
		? hex2hsv(hexColor)
		: { hue: 0, saturation: 0, brightness: 1, alpha: 1 };

	const hsbaRef = useRef(initialHsba);

	const [color, setColor] = useState<string>(() => hsv2hex(initialHsba.hue, initialHsba.saturation, initialHsba.brightness, initialHsba.alpha).toUpperCase());
	
	const { copied, copy } = useCopy(color, 600);

	const containerRef = useRef<HTMLDivElement>(null);
	const rootRef = useRef<HTMLDivElement>(null);
	const paletteRef = useRef<HTMLDivElement>(null);
	const paletteHandleRef = useRef<HTMLDivElement>(null);
	const hueSliderRef = useRef<HTMLInputElement>(null);
	const transparencySliderRef = useRef<HTMLInputElement>(null);
	const previewRef = useRef<HTMLDivElement>(null);

	useClickOutside(rootRef, () => setOpen(false));

	const syncUI = useCallback(() =>
	{
		const { hue, saturation, brightness, alpha } = hsbaRef.current;
		const hex = hsv2hex(hue, saturation, brightness, alpha).toUpperCase();
		const opaqueHex = hex.length === 9 ? hex.slice(0, -2) : hex;

		if(hueSliderRef.current)
		{
			hueSliderRef.current.value = String(hue);
			hueSliderRef.current.style.setProperty('--thumb-color', `hsl(${hue}, 100%, 50%)`);
		}

		if(transparencySliderRef.current)
		{
			transparencySliderRef.current.value = String(Math.round(alpha * 100));
			transparencySliderRef.current.style.setProperty('--thumb-color', hex);
		}

		if(containerRef.current)
			containerRef.current.style.setProperty('--overlay-color', hex);

		if(rootRef.current)
			rootRef.current.style.setProperty('--transparencySliderBG', opaqueHex);

		if(previewRef.current)
			previewRef.current.style.setProperty('--overlay-color', hex);

		if(paletteRef.current)
		{
			paletteRef.current.style.background = `
				linear-gradient(to top, #000, transparent),
				linear-gradient(to right, #fff, transparent),
				hsl(${hue}, 100%, 50%)
			`;
		}

		if(paletteHandleRef.current)
		{
			paletteHandleRef.current.style.background = opaqueHex;
			paletteHandleRef.current.style.left = `${saturation * 100}%`;
			paletteHandleRef.current.style.top = `${100 - brightness * 100}%`;
		}

		setColor(hex);
		return hex;
	}, []);

	const handleUpdate = useCallback(() =>
	{
		const hex = syncUI();
		onChange(hex);
	}, [syncUI, onChange]);

	useEffect(() =>
	{
		if(hexColor && hexColor.toUpperCase() !== color)
		{
			hsbaRef.current = hex2hsv(hexColor);
			syncUI();
		}
	}, [hexColor, color, syncUI]);

	useEffect(() =>
	{
		if(isOpen) syncUI();
	}, [isOpen, syncUI]);

	useEffect(() => {syncUI()}, [syncUI]);


	const onHueInput = (e: ChangeEvent<HTMLInputElement>) =>
	{
		hsbaRef.current.hue = Number(e.target.value);
		handleUpdate();
	};
	
	const onTransparencyInput = (e: ChangeEvent<HTMLInputElement>) =>
	{
		hsbaRef.current.alpha = Number(e.target.value) / 100;
		handleUpdate();
	};

	const updatePalletePosition = useCallback((clientX: number, clientY: number) =>
	{
		if(!paletteRef.current) return;
		const rect = paletteRef.current.getBoundingClientRect();
		hsbaRef.current.saturation = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
		hsbaRef.current.brightness = 1 - Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

		handleUpdate();
	}, [handleUpdate]);

	const onPointerDown = (e: PointerEvent<HTMLDivElement>) =>
	{
		updatePalletePosition(e.clientX, e.clientY);

		const onPoinerMove = (moveEvent: globalThis.PointerEvent) => updatePalletePosition(moveEvent.clientX, moveEvent.clientY);
		const onPointerUp = () => window.removeEventListener('pointermove', onPoinerMove);

		window.addEventListener('pointermove', onPoinerMove);
		window.addEventListener('pointerup', onPointerUp, { once: true });
	};

	const onEyeDroppedClick = async () =>
	{
		if(!window.EyeDropper) return;

		try
		{
			const eyeDropper = new window.EyeDropper();
			const result = await eyeDropper.open();

			const { hue, saturation, brightness } = hex2hsv(result.sRGBHex);
			hsbaRef.current = { hue, saturation, brightness, alpha: 1 };
			handleUpdate();

		}
		catch{/**/}
	};

	return (
		<div
			ref = {containerRef}
			onClick = {() => setOpen(true) }
			className = {styles.container}
		>
			{
				isOpen &&
				(<div ref = {rootRef} className = {styles.colorPicker}>
					<div ref = {paletteRef} onPointerDown = {onPointerDown} className = {styles.palette}>
						<div ref = {paletteHandleRef} className = {styles.handle}></div>
					</div>

					<div className = {`${styles.sliderWrapper} ${styles.hue}`}>
						<input ref = {hueSliderRef} type="range" min="0" max="360" defaultValue = {0} onChange = {onHueInput} />
					</div>

					<div className = {`${styles.sliderWrapper} ${styles.transparency}`}>
						<input ref = {transparencySliderRef} type="range" min="0" max="100" defaultValue = {100} onChange = {onTransparencyInput} />
					</div>

					<div className = {styles.section}>
						<div className   = {`${styles.iconWrapper} ${styles.eyeDropper}`} onClick = {onEyeDroppedClick} >
							<EyeDropper className = {styles.icon} />
						</div>

						<div className = {`${styles.preview}`} onClick = {copy}>
							<div ref = {previewRef} className = {styles.color}>{copied ? 'Copied' : color}</div>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}