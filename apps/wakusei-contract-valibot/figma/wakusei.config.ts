import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/figma.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
