import { defineConfig } from 'wakusei'

// Amazon SageMaker Service 2017-07-24, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/sagemaker/2017-07-24/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/sagemaker/2017-07-24/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
