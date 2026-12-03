import { defineConfig } from 'wakusei'

// AWS Budgets 2016-10-20, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/budgets/2016-10-20/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/budgets/2016-10-20/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
