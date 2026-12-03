import { defineConfig } from 'wakusei'

// ClickSend REST API v3 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/clicksend.com/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/clicksend.com/1.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
