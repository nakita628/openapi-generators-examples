import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({ input: '../../../openapi/freee-hr.json', schema: 'valibot' })
