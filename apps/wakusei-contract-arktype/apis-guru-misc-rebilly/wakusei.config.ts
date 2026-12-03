import { defineConfig } from 'wakusei'

// Rebilly REST API 2.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/rebilly.com/2.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/rebilly.com/2.1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
