import { defineConfig } from 'wakusei'

// The Blue Alliance API v3 3.8.2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/thebluealliance.com/3.8.2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/thebluealliance.com/3.8.2/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
