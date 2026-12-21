declare module '*.module.css'
{
	const classes: Record<string, string>;
	export default classes;
}

interface IEyeDropperResult
{
	sRGBHex: string;
};

interface IEyeDropperApi
{
	open(options?: { signal?: AbortSignal }): Promise<IEyeDropperResult>;
};

declare global
{
	interface Window
	{
		EyeDropper?: new () => IEyeDropperApi;
	};
}

export {};