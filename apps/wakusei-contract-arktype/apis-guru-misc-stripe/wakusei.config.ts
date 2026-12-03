import { defineConfig } from 'wakusei'

export default defineConfig({
  // Stripe API 2022-11-15, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/stripe.com/2022-11-15/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/stripe.com/2022-11-15/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
