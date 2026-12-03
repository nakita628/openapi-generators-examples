import { defineConfig } from 'wakusei'

export default defineConfig({
  // Ecommerce API 9.3.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apideck.com/ecommerce/9.3.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apideck.com/ecommerce/9.3.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
