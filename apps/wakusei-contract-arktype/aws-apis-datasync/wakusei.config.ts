import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS DataSync 2018-11-09, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/datasync/2018-11-09/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/datasync/2018-11-09/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
