import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon SageMaker Feature Store Runtime 2020-07-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/sagemaker-featurestore-runtime/2020-07-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/sagemaker-featurestore-runtime/2020-07-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
