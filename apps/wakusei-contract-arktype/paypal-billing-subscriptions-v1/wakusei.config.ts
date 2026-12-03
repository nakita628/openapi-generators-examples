import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/paypal-billing-subscriptions-v1.json', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
