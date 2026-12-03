import { defineConfig } from 'wakusei'

// Render Public API 1.0.0, official OpenAPI spec:
// https://api-docs.render.com/openapi/render-public-api-1.json
export default defineConfig({ input: 'https://api-docs.render.com/openapi/render-public-api-1.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
