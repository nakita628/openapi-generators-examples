import { defineConfig } from 'wakusei'

// Veteran Confirmation 0.0.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/va.gov/confirmation/0.0.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/va.gov/confirmation/0.0.1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
