import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon QLDB Session 2019-07-11, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/qldb-session/2019-07-11/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/qldb-session/2019-07-11/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
