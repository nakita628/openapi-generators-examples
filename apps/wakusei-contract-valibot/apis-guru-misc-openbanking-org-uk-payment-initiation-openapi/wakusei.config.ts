import { defineConfig } from 'wakusei'

export default defineConfig({
  // Payment Initiation API 3.1.7, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/openbanking.org.uk/payment-initiation-openapi/3.1.7/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/openbanking.org.uk/payment-initiation-openapi/3.1.7/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
