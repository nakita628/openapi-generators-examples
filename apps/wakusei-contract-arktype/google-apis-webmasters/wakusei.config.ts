import { defineConfig } from 'wakusei'

export default defineConfig({
  // Search Console API v3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/webmasters/v3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/webmasters/v3/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
