const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

const originalGetPolyfills = config.serializer.getPolyfills
  ? config.serializer.getPolyfills.bind(config.serializer)
  : () => [];

config.serializer.getPolyfills = (ctx) => [
  require.resolve('./metro.polyfills.js'),
  ...originalGetPolyfills(ctx),
];

module.exports = config;
