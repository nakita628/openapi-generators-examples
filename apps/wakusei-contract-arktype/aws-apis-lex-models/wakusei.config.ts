import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Lex Model Building Service 2017-04-19, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/lex-models/2017-04-19/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/lex-models/2017-04-19/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
