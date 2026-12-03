import { defineConfig } from 'wakusei'

export default defineConfig({
  // Cloud Asset API v1p7beta1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/cloudasset/v1p7beta1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/cloudasset/v1p7beta1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
