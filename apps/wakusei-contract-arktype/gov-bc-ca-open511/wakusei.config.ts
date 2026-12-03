import { defineConfig } from 'wakusei'

// DriveBC's Open511 API 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/gov.bc.ca/open511/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/gov.bc.ca/open511/1.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
