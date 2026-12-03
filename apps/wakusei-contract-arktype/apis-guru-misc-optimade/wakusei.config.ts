import { defineConfig } from 'wakusei'

// OPTIMADE API 1.1.0~develop, official OpenAPI spec:
// https://api.apis.guru/v2/specs/optimade.local/1.1.0~develop/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/optimade.local/1.1.0~develop/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
