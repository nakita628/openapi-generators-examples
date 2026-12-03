import { defineConfig } from 'wakusei'

export default defineConfig({
  // CircleCI API v2, official OpenAPI spec:
  // https://circleci.com/api/v2/openapi.json
  input: 'https://circleci.com/api/v2/openapi.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
