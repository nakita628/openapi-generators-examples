import { defineConfig } from 'wakusei'

// Unleash API 8.3.1, official OpenAPI spec:
// https://app.getunleash.io/demo/docs/openapi.json
export default defineConfig({ input: 'https://app.getunleash.io/demo/docs/openapi.json', output: '.', mode: 'server', schema: 'valibot' })
