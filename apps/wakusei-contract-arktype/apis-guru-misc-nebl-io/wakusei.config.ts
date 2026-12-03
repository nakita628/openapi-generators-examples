import { defineConfig } from 'wakusei'

// Neblio REST API Suite 1.3.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/nebl.io/1.3.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/nebl.io/1.3.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
