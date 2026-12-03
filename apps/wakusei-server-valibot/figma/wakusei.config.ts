import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/figma.yaml', output: '.', mode: 'server', schema: 'valibot' })
