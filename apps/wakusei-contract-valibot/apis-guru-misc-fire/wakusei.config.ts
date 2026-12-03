import { defineConfig } from 'wakusei'

// Fire Financial Services Business API 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/fire.com/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/fire.com/1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
