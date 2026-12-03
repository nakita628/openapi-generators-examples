import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Personalize Runtime 2018-05-22, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/personalize-runtime/2018-05-22/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/personalize-runtime/2018-05-22/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
