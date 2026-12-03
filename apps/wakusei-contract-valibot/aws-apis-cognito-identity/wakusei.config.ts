import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Cognito Identity 2014-06-30, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/cognito-identity/2014-06-30/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/cognito-identity/2014-06-30/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
