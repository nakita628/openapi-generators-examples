import { defineConfig } from 'wakusei'

export default defineConfig({
  // YNAB API Endpoints 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/youneedabudget.com/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/youneedabudget.com/1.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
