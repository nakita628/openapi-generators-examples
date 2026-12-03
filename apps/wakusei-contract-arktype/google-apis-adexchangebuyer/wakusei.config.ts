import { defineConfig } from 'wakusei'

// Ad Exchange Buyer API v1.4, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/adexchangebuyer/v1.4/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/adexchangebuyer/v1.4/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
