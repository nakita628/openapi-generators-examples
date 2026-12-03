import { defineConfig } from 'wakusei'

export default defineConfig({
  // AdSense Management API v1.4, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/adsense/v1.4/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/adsense/v1.4/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
