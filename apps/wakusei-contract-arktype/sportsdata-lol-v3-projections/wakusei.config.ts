import { defineConfig } from 'wakusei'

export default defineConfig({
  // LoL v3 Projections 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/sportsdata.io/lol-v3-projections/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/sportsdata.io/lol-v3-projections/1.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
