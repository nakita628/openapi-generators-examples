import { defineConfig } from 'wakusei'

// HERE Tracking 2.1.191, official OpenAPI spec:
// https://api.apis.guru/v2/specs/here.com/tracking/2.1.191/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/here.com/tracking/2.1.191/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
