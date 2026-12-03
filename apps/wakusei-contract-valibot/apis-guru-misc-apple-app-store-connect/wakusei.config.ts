import { defineConfig } from 'wakusei'

// App Store Connect API 1.4.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apple.com/app-store-connect/1.4.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apple.com/app-store-connect/1.4.1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
