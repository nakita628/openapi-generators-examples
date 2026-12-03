import { defineConfig } from 'wakusei'

export default defineConfig({
  // Twelve Data API 0.0.1, official OpenAPI spec:
  // https://api.twelvedata.com/doc/swagger/openapi.json
  input: 'https://api.twelvedata.com/doc/swagger/openapi.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
