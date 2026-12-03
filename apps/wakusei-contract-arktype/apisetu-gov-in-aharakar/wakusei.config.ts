import { defineConfig } from 'wakusei'

export default defineConfig({
  // Food, Civil Supplies and Consumer Affairs Department, Karnataka 3.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apisetu.gov.in/aharakar/3.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/aharakar/3.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
