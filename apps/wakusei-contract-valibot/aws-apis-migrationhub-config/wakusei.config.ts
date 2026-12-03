import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Migration Hub Config 2019-06-30, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/migrationhub-config/2019-06-30/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/migrationhub-config/2019-06-30/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
