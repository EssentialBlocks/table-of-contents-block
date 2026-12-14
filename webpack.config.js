const path = require("path");
const defaultConfig = require("@wordpress/scripts/config/webpack.config");
const MiniCSSExtractPlugin = require("mini-css-extract-plugin");
const { ProvidePlugin } = require("webpack");

// src/ reads the shared `EssentialBlocksLocalize` / `eb_conditional_localize`
// names as free globals. Resolve them to this plugin's own localized objects,
// as config/modules.webpack.config.js does for the controls bundle, so the
// block never reads another Essential Blocks plugin's data. See config/localize.js.
const localizeModule = path.resolve(__dirname, "config/localize.js");

const plugins = defaultConfig.plugins.filter(
	(plugin) =>
		plugin.constructor.name != "MiniCssExtractPlugin" &&
		plugin.constructor.name != "CleanWebpackPlugin" &&
		plugin.constructor.name != "RtlCssPlugin"
);

let allEntries = {
	dist: "./src/index.js",
	"./dist/frontend": "./src/frontend.js",
};

const config = {
	...defaultConfig,
	entry: allEntries,
	output: {
		path: path.resolve(__dirname),
		filename: "[name]/index.js",
	},
	plugins: [
		...plugins,
		new ProvidePlugin({
			EssentialBlocksLocalize: [localizeModule, "EssentialBlocksLocalize"],
			eb_conditional_localize: [localizeModule, "eb_conditional_localize"],
		}),
		new MiniCSSExtractPlugin({
			filename: "dist/style.css",
		}),
	],
};

module.exports = config;
