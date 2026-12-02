import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/freee-iv.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
