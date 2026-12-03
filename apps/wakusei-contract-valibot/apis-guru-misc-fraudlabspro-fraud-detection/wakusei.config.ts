import { defineConfig } from 'wakusei'

export default defineConfig({
  // FraudLabs Pro Fraud Detection 1.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/fraudlabspro.com/fraud-detection/1.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/fraudlabspro.com/fraud-detection/1.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
