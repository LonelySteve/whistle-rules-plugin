import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import {ElementPlusResolver} from 'unplugin-vue-components/resolvers'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [vue(),
        AutoImport({
            resolvers: [ElementPlusResolver()],
        }),
        Components({
            resolvers: [ElementPlusResolver()],
        }),
    ],
    build: {
        target: 'es2015',
        rollupOptions: {
            input: {
                main: 'index.html',
                background: 'src/background/index.js',
                contentScript: 'src/contentScript/index.js'
            },
            output: {
                manualChunks: {},
                format:'cjs',
                entryFileNames: ({name}) => {
                    if (['background', 'contentScript'].includes(name)) return `${name}.js`;
                    return 'assets/[name].[hash].js';
                }
            }
        }
    }
})
