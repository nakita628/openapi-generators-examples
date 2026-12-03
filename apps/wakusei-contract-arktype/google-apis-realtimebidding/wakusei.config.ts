import { defineConfig } from 'wakusei'

// Real-time Bidding API v1alpha, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/realtimebidding/v1alpha/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/realtimebidding/v1alpha/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
