import { defineConfig } from 'wakusei'

export default defineConfig({
  // Aiven API Documentation v1, official OpenAPI spec:
  // https://api.aiven.io/doc/openapi.json
  input: 'https://api.aiven.io/doc/openapi.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
