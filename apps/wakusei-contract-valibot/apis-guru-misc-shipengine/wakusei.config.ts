import { defineConfig } from 'wakusei'

export default defineConfig({
  // ShipEngine API 1.1.202303022103, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/shipengine.com/1.1.202303022103/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/shipengine.com/1.1.202303022103/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
