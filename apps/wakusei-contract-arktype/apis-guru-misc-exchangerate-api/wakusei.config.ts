import { defineConfig } from 'wakusei'

export default defineConfig({
  // ExchangeRate-API 4, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/exchangerate-api.com/4/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/exchangerate-api.com/4/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
