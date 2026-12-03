import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({ input: '../../../openapi/paypal-billing-subscriptions-v1.json', schema: 'valibot' })
