import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Glue DataBrew 2017-07-25, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/databrew/2017-07-25/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/databrew/2017-07-25/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
