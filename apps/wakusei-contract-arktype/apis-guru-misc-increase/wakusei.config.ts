import { defineConfig } from 'wakusei'

// Increase API 0.0.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/increase.com/0.0.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/increase.com/0.0.1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
