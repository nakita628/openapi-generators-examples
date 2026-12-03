import { defineConfig } from 'wakusei'

export default defineConfig({
  // NBA v3 RotoBaller Premium News 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/sportsdata.io/nba-v3-rotoballer-premium-news/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/sportsdata.io/nba-v3-rotoballer-premium-news/1.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
