import { defineConfig } from 'wakusei'

export default defineConfig({
  // Unleash API 8.3.1, official OpenAPI spec:
  // https://app.getunleash.io/demo/docs/openapi.json
  input: 'https://app.getunleash.io/demo/docs/openapi.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
