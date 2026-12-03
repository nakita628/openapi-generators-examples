import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Detective 2018-10-26, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/detective/2018-10-26/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/detective/2018-10-26/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
