import { defineConfig } from 'wakusei'

// Webhook Type Definition 1.0.0, official OpenAPI spec:
// https://github.com/line/line-openapi/blob/967498a4e192914679ad0571d5845b29aa9755de/webhook.yml
export default defineConfig({ input: 'https://raw.githubusercontent.com/line/line-openapi/main/webhook.yml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
