import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // AWSKendraFrontendService 2019-02-03, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/kendra/2019-02-03/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/kendra/2019-02-03/openapi.yaml',
  schema: 'valibot',
})
