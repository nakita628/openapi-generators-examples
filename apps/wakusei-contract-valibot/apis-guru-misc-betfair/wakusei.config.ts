import { defineConfig } from 'wakusei'

// Betfair: Exchange Streaming API 1.0.1423, official OpenAPI spec:
// https://api.apis.guru/v2/specs/betfair.com/1.0.1423/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/betfair.com/1.0.1423/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
