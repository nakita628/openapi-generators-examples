import { defineConfig } from 'wakusei'

// Billingo API v3 3.0.7, official OpenAPI spec:
// https://api.apis.guru/v2/specs/billingo.hu/3.0.7/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/billingo.hu/3.0.7/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
