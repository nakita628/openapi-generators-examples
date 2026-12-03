import { defineConfig } from 'wakusei'

export default defineConfig({
  // Massive API 1.0.0, official OpenAPI spec:
  // https://api.polygon.io/openapi
  input: 'https://api.polygon.io/openapi',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
