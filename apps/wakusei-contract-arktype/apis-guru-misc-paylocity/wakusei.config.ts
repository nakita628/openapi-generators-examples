import { defineConfig } from 'wakusei'

// Paylocity API 2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/paylocity.com/2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/paylocity.com/2/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
