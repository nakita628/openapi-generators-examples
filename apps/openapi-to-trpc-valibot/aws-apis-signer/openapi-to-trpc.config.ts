import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // AWS Signer 2017-08-25, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/signer/2017-08-25/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/signer/2017-08-25/openapi.yaml',
  schema: 'valibot',
})
