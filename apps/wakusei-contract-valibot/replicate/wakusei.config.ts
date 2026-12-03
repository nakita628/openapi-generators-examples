import { defineConfig } from 'wakusei'

export default defineConfig({
  // Replicate HTTP API 1.0.0-a1, official OpenAPI spec:
  // https://api.replicate.com/openapi.json
  input: 'https://api.replicate.com/openapi.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
