import { defineConfig } from 'wakusei'

// Flat API 2.13.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/flat.io/2.13.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/flat.io/2.13.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
