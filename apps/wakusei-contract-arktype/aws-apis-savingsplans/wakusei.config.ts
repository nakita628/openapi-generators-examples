import { defineConfig } from 'wakusei'

// AWS Savings Plans 2019-06-28, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/savingsplans/2019-06-28/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/savingsplans/2019-06-28/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
