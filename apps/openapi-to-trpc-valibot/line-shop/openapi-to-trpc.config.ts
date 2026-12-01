import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({ input: '../../../openapi/line-shop.yaml', schema: 'valibot' })
