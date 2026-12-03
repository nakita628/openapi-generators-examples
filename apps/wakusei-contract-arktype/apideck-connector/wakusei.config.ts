import { defineConfig } from 'wakusei'

// Connector API 9.3.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apideck.com/connector/9.3.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apideck.com/connector/9.3.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
