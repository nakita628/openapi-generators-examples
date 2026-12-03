import { defineConfig } from 'wakusei'

// Accounting API 9.3.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apideck.com/accounting/9.3.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apideck.com/accounting/9.3.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
