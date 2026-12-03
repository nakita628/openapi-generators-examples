import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Budgets 2016-10-20, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/budgets/2016-10-20/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/budgets/2016-10-20/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
