import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon HealthLake 2017-07-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/healthlake/2017-07-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/healthlake/2017-07-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
