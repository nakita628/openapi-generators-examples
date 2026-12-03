import { defineConfig } from 'wakusei'

// ShipEngine API 1.1.202303022103, official OpenAPI spec:
// https://api.apis.guru/v2/specs/shipengine.com/1.1.202303022103/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/shipengine.com/1.1.202303022103/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
