import { defineConfig } from 'wakusei'

export default defineConfig({
  // Subscriptions 1.8, official OpenAPI spec:
  // https://github.com/paypal/paypal-rest-api-specifications/blob/90e8041ffe02d80c452d2b476bedd59a8d219bdc/openapi/billing_subscriptions_v1.json
  input: 'https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/billing_subscriptions_v1.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
