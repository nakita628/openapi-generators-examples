import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Certificate Manager Private Certificate Authority 2017-08-22, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/acm-pca/2017-08-22/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/acm-pca/2017-08-22/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
