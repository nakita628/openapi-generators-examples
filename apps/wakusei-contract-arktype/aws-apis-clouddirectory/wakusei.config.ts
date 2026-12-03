import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon CloudDirectory 2017-01-11, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/clouddirectory/2017-01-11/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/clouddirectory/2017-01-11/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
