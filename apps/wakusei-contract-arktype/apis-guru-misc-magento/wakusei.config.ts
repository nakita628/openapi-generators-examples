import { defineConfig } from 'wakusei'

// Magento B2B 2.2.10, official OpenAPI spec:
// https://api.apis.guru/v2/specs/magento.com/2.2.10/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/magento.com/2.2.10/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
