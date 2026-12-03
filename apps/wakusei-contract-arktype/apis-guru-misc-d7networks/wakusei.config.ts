import { defineConfig } from 'wakusei'

// D7SMS 1.0.2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/d7networks.com/1.0.2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/d7networks.com/1.0.2/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
