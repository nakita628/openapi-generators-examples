import { defineConfig } from 'wakusei'

// Massive API 1.0.0, official OpenAPI spec:
// https://api.polygon.io/openapi
export default defineConfig({ input: 'https://api.polygon.io/openapi', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
