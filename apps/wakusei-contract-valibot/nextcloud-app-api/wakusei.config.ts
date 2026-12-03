import { defineConfig } from 'wakusei'

export default defineConfig({
  // app_api 0.0.1, official OpenAPI spec:
  // https://github.com/nextcloud/app_api/blob/6f5990aa1e56bd0dacaf5b6dc5fce5c03e4becca/openapi.json
  input: 'https://raw.githubusercontent.com/nextcloud/app_api/main/openapi.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
