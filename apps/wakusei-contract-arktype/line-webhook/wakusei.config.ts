import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/line-webhook.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
