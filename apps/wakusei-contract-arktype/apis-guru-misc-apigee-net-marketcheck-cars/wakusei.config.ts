import { defineConfig } from 'wakusei'

// Marketcheck APIs 2.01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apigee.net/marketcheck-cars/2.01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apigee.net/marketcheck-cars/2.01/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
