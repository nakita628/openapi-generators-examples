import { defineConfig } from 'wakusei'

// Commerce API 2.1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/codat.io/commerce/2.1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/codat.io/commerce/2.1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
