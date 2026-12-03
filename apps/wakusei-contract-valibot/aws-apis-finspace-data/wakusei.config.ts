import { defineConfig } from 'wakusei'

// FinSpace Public API 2020-07-13, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/finspace-data/2020-07-13/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/finspace-data/2020-07-13/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
