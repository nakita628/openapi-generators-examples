import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/line-webhook.yaml', output: '.', mode: 'server', schema: 'arktype' })
