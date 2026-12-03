import { defineConfig } from 'wakusei'

export default defineConfig({
  // App Store Connect API 1.4.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apple.com/app-store-connect/1.4.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apple.com/app-store-connect/1.4.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
