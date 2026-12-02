import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/freee-hr.json', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
