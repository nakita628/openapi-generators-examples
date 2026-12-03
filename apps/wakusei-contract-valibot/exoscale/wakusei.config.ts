import { defineConfig } from 'wakusei'

// Exoscale API 2.0.0, official OpenAPI spec:
// https://openapi-v2.exoscale.com/source.json
export default defineConfig({ input: 'https://openapi-v2.exoscale.com/source.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
