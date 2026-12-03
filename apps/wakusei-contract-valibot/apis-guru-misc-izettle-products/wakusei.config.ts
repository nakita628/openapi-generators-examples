import { defineConfig } from 'wakusei'

export default defineConfig({
  // Product Library API 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/izettle.com/products/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/izettle.com/products/1.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
