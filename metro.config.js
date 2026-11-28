// metro.config.js
// Configuração do Metro para o expo-sqlite funcionar na versão web
// (https://docs.expo.dev/versions/v58.0.0/sdk/sqlite/#web-setup).
// No Android/iOS (Expo Go ou build nativo) não faz diferença.

const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Permite importar arquivos .wasm (o SQLite da web é WebAssembly)
config.resolver.assetExts.push('wasm');

// Cabeçalhos COEP/COOP: necessários para o SharedArrayBuffer usado pelo SQLite na web
config.server.enhanceMiddleware = (middleware) => {
    return (req, res, next) => {
        res.setHeader('Cross-Origin-Embedder-Policy', 'credentialless');
        res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
        middleware(req, res, next);
    };
};

module.exports = config;