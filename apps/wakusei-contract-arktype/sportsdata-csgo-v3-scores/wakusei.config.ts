import { defineConfig } from 'wakusei'

export default defineConfig({
  // CS:GO v3 Scores 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/sportsdata.io/csgo-v3-scores/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/sportsdata.io/csgo-v3-scores/1.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
