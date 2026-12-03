import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/figma.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
