import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Amazon Inspector 2016-02-16, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/inspector/2016-02-16/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/inspector/2016-02-16/openapi.yaml',
  schema: 'valibot',
})
