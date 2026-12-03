import { defineConfig } from 'wakusei'

export default defineConfig({
  // NHL v3 Play-by-Play 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/sportsdata.io/nhl-v3-play-by-play/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/sportsdata.io/nhl-v3-play-by-play/1.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
