import { defineConfig } from 'wakusei'

export default defineConfig({
  // Tag Manager API v2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/tagmanager/v2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/tagmanager/v2/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
