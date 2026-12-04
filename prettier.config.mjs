/** @type {import("prettier").Config & import("prettier-plugin-tailwindcss").PluginOptions} */
const config = {
	plugins: ["prettier-plugin-tailwindcss"],
	tailwindStylesheet: "./src/app/globals.css",
	useTabs: true,
	tabWidth: 4,
	printWidth: 100,
	trailingComma: "all",
};

export default config;
