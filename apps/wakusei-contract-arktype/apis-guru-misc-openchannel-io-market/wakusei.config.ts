import { defineConfig } from 'wakusei'

export default defineConfig({
  // OpenChannel Market API 2.0.24, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/openchannel.io/market/2.0.24/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/openchannel.io/market/2.0.24/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
