import { defineConfig } from 'wakusei'

// IX-API 2.1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ix-api.net/2.1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ix-api.net/2.1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
