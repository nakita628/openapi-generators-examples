import { defineConfig } from 'wakusei'

export default defineConfig({
  // Accelerated Mobile Pages (AMP) URL API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/acceleratedmobilepageurl/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/acceleratedmobilepageurl/v1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
