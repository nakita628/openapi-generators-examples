import { defineConfig } from 'wakusei'

// elmah.io API v3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/elmah.io/v3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/elmah.io/v3/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
