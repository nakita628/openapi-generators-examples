import { defineConfig } from 'wakusei'

export default defineConfig({
  // MLB v3 RotoBaller Articles 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/sportsdata.io/mlb-v3-rotoballer-articles/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/sportsdata.io/mlb-v3-rotoballer-articles/1.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
