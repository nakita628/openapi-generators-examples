import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon QLDB 2019-01-02, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/qldb/2019-01-02/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/qldb/2019-01-02/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
