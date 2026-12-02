import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/freee-accounting.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
