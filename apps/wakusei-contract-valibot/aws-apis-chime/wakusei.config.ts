import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Chime 2018-05-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/chime/2018-05-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/chime/2018-05-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
