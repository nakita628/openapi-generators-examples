import { defineConfig } from 'wakusei'

// Business Registries 0.0.6, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ato.gov.au/0.0.6/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ato.gov.au/0.0.6/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
