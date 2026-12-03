import { defineConfig } from 'wakusei'

// Retail API v2alpha, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/retail/v2alpha/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/retail/v2alpha/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
