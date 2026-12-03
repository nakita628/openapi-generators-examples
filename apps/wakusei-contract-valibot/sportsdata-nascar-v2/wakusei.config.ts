import { defineConfig } from 'wakusei'

// NASCAR v2 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/sportsdata.io/nascar-v2/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/sportsdata.io/nascar-v2/1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
