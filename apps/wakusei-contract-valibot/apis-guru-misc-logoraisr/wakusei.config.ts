import { defineConfig } from 'wakusei'

// API docs | logoraisr.com v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/logoraisr.com/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/logoraisr.com/v1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
