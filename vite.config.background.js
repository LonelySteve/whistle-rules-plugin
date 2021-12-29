import {defineConfig} from "vite";

const path = require('path');

export default defineConfig({
    base: path.join(__dirname, './background/'),
    build: {
        rollupOptions: {
            input: 'background/index.js'
        },
        lib: {
            formats: ['iife'],
            name: 'background',
            fileName: () => 'background.js'
        },
        emptyOutDir: false
    }
})
