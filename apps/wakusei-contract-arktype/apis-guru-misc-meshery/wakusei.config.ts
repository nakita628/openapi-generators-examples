import { defineConfig } from 'wakusei'

// Meshery API. 0.4.27, official OpenAPI spec:
// https://api.apis.guru/v2/specs/meshery.local/0.4.27/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/meshery.local/0.4.27/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
