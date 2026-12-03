import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon FSx 2018-03-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/fsx/2018-03-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/fsx/2018-03-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
