import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon SageMaker Service 2017-07-24, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/sagemaker/2017-07-24/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/sagemaker/2017-07-24/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
