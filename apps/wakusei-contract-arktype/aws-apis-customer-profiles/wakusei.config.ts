import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Connect Customer Profiles 2020-08-15, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/customer-profiles/2020-08-15/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/customer-profiles/2020-08-15/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
