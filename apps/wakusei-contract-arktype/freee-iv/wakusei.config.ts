import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/freee-iv.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
