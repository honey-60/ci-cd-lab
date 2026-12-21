import { mergeConfig } from 'vite'
import { defineConfig } from 'vitest/config'
import viteConfig from './vite.config.ts'

export default mergeConfig(
    viteConfig,
    defineConfig({
        test: {
            environment: 'jsdom',
            globals: true,
            include: ['src/**/*.{test,spec}.{js,ts}'],
            coverage: {
                provider: 'v8',
                reporter: ['text', 'html'],
                include: ['src/**/*.{js,ts,vue}'],
                exclude: ['src/**/*.d.ts', 'src/main.{js,ts}'],
            },
        },
    })
)