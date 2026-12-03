import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/freee-sm.yaml', output: '.', mode: 'server', schema: 'valibot' })
