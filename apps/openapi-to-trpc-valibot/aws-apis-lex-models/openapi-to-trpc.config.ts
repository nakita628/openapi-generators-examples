import { defineConfig } from 'openapi-to-trpc'

// Amazon Lex Model Building Service 2017-04-19, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/lex-models/2017-04-19/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/lex-models/2017-04-19/openapi.yaml', schema: 'valibot' })
