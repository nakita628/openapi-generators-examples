import { defineConfig } from 'wakusei'

// Twelve Data API 0.0.1, official OpenAPI spec:
// https://api.twelvedata.com/doc/swagger/openapi.json
export default defineConfig({ input: 'https://api.twelvedata.com/doc/swagger/openapi.json', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
