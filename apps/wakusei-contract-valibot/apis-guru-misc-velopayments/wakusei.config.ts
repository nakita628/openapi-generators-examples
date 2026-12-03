import { defineConfig } from 'wakusei'

export default defineConfig({
  // Velo Payments APIs 2.34.63, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/velopayments.com/2.34.63/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/velopayments.com/2.34.63/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
