import { defineConfig } from 'wakusei'

export default defineConfig({
  // X API v2 2.175, official OpenAPI spec:
  // https://api.twitter.com/2/openapi.json
  input: 'https://api.twitter.com/2/openapi.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
