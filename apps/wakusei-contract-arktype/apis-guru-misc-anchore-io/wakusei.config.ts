import { defineConfig } from 'wakusei'

// Anchore Engine API Server 0.1.20, official OpenAPI spec:
// https://api.apis.guru/v2/specs/anchore.io/0.1.20/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/anchore.io/0.1.20/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
