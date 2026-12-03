import { defineConfig } from 'wakusei'

// Public Api v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/combell.com/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/combell.com/v2/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
