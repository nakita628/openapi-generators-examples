import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/freee-sm.yaml', output: '.', mode: 'contract', schema: 'zod', template: { output: 'src/handlers' } })
