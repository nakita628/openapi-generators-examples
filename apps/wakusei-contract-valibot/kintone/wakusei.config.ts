import { defineConfig } from 'wakusei'

export default defineConfig({
  // Kintone REST API 2026.11.26, official OpenAPI spec:
  // https://github.com/kintone/openapi-spec/blob/cf2f9c9cc8245f11bffce786ddeb98be7fc588d9/openapi.yaml
  input: 'https://raw.githubusercontent.com/kintone/openapi-spec/main/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
