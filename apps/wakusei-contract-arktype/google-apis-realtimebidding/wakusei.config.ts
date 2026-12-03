import { defineConfig } from 'wakusei'

export default defineConfig({
  // Real-time Bidding API v1alpha, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/realtimebidding/v1alpha/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/realtimebidding/v1alpha/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
