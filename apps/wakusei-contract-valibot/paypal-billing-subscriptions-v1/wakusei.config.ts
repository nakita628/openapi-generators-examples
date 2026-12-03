import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/paypal-billing-subscriptions-v1.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
