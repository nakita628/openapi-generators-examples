import { defineConfig } from 'wakusei'

export default defineConfig({
  // Google My Business API v4, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/my-business/v4/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/my-business/v4/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
