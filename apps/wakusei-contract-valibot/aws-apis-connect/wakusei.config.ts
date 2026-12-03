import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Connect Service 2017-08-08, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/connect/2017-08-08/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/connect/2017-08-08/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
