import { defineConfig } from 'wakusei'

export default defineConfig({
  // Magento B2B 2.2.10, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/magento.com/2.2.10/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/magento.com/2.2.10/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
