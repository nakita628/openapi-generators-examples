import { defineConfig } from 'wakusei'

// Twitter API v2 2.61, official OpenAPI spec:
// https://api.apis.guru/v2/specs/twitter.com/current/2.61/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/twitter.com/current/2.61/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
