import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Appflow 2020-08-23, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/appflow/2020-08-23/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/appflow/2020-08-23/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
