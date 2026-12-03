import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon SageMaker Runtime 2017-05-13, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/runtime.sagemaker/2017-05-13/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/runtime.sagemaker/2017-05-13/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
