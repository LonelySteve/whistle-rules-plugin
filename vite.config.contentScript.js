import {defineConfig} from "vite";

const path = require('path');

export default defineConfig({
    base: path.join(__dirname, './contentScript/'),
    build: {
        rollupOptions: {
            input: 'contentScript/index.js'
        },
        lib: {
            formats: ['iife'],
            name: 'contentScript',
            fileName: () => 'contentScript.js'
        },
        emptyOutDir: false
    }
})
