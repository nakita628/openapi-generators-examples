import { defineConfig } from 'wakusei'

// Amazon Lex Model Building Service 2017-04-19, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/lex-models/2017-04-19/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/lex-models/2017-04-19/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
