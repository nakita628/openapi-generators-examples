import { defineConfig } from 'wakusei'

// Bungie.Net API 2.18.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/bungie.net/2.18.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/bungie.net/2.18.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
