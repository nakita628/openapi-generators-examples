import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Storage Gateway 2013-06-30, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/storagegateway/2013-06-30/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/storagegateway/2013-06-30/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
