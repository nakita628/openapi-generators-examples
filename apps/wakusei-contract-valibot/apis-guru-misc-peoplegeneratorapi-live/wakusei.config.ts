import { defineConfig } from 'wakusei'

// OpenAPI definition v0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/peoplegeneratorapi.live/v0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/peoplegeneratorapi.live/v0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
