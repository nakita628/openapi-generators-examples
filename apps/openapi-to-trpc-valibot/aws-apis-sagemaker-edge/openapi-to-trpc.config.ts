import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Amazon Sagemaker Edge Manager 2020-09-23, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/sagemaker-edge/2020-09-23/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/sagemaker-edge/2020-09-23/openapi.yaml',
  schema: 'valibot',
})
