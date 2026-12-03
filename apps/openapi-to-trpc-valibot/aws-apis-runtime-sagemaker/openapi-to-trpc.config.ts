import { defineConfig } from 'openapi-to-trpc'

// Amazon SageMaker Runtime 2017-05-13, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/runtime.sagemaker/2017-05-13/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/runtime.sagemaker/2017-05-13/openapi.yaml', schema: 'valibot' })
