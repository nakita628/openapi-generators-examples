import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Interactive Video Service 2020-07-14, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/ivs/2020-07-14/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/ivs/2020-07-14/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
