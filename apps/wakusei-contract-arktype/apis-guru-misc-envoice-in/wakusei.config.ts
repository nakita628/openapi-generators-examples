import { defineConfig } from 'wakusei'

// API v1.0.0 v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/envoice.in/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/envoice.in/v1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
