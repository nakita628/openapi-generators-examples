import { defineConfig } from 'wakusei'

// Customer Credit API 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/vtex.local/Customer-Credit-API/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/vtex.local/Customer-Credit-API/1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
