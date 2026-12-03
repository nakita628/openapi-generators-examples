import { defineConfig } from 'wakusei'

export default defineConfig({
  // Google Pay Passes API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/walletobjects.googleapis.com/pay-passes/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/walletobjects.googleapis.com/pay-passes/v1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
