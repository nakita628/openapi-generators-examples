import { defineConfig } from 'wakusei'

export default defineConfig({
  // Render Public API 1.0.0, official OpenAPI spec:
  // https://api-docs.render.com/openapi/render-public-api-1.json
  input: 'https://api-docs.render.com/openapi/render-public-api-1.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
