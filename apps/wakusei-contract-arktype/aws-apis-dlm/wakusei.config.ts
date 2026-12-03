import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Data Lifecycle Manager 2018-01-12, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/dlm/2018-01-12/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/dlm/2018-01-12/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
