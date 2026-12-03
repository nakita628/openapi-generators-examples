import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/freee-sm.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
