import { defineConfig } from 'wakusei'

// Alerter System API 1.6.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/alertersystem.com/1.6.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/alertersystem.com/1.6.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
