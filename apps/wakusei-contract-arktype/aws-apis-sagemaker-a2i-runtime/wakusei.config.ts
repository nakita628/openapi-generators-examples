import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Augmented AI Runtime 2019-11-07, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/sagemaker-a2i-runtime/2019-11-07/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/sagemaker-a2i-runtime/2019-11-07/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
