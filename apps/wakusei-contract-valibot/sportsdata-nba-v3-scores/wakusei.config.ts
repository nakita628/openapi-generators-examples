import { defineConfig } from 'wakusei'

// NBA v3 Scores 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/sportsdata.io/nba-v3-scores/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/sportsdata.io/nba-v3-scores/1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
