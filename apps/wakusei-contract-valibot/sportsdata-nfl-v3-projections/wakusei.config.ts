import { defineConfig } from 'wakusei'

export default defineConfig({
  // NFL v3 Projections 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/sportsdata.io/nfl-v3-projections/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/sportsdata.io/nfl-v3-projections/1.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
