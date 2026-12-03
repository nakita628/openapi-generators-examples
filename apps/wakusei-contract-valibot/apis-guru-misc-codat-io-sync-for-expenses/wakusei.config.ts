import { defineConfig } from 'wakusei'

export default defineConfig({
  // Codat Expense API prealpha, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/codat.io/sync-for-expenses/prealpha/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/codat.io/sync-for-expenses/prealpha/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
