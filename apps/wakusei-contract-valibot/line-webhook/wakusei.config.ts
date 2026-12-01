import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/line-webhook.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
