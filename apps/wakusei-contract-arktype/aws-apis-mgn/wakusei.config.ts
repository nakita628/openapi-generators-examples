import { defineConfig } from 'wakusei'

export default defineConfig({
  // Application Migration Service 2020-02-26, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/mgn/2020-02-26/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/mgn/2020-02-26/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
