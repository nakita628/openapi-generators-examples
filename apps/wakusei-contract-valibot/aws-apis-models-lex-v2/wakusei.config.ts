import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Lex Model Building V2 2020-08-07, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/models.lex.v2/2020-08-07/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/models.lex.v2/2020-08-07/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
