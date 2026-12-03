import { defineConfig } from 'wakusei'

// MasterData API - v1 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/vtex.local/MasterData-API-/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/vtex.local/MasterData-API-/1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
