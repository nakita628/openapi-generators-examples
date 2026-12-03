import { defineConfig } from 'wakusei'

// VTEX Do API 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/vtex.local/VTEX-Do-API/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/vtex.local/VTEX-Do-API/1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
