import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Macie 2017-12-19, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/macie/2017-12-19/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/macie/2017-12-19/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
