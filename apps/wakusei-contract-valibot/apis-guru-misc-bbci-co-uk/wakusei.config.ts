import { defineConfig } from 'wakusei'

// BBC iPlayer Business Layer 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/bbci.co.uk/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/bbci.co.uk/1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
