import { defineConfig } from 'wakusei'

// SIGNL4 API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/signl4.com/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/signl4.com/v1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
