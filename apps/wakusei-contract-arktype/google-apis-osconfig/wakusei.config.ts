import { defineConfig } from 'wakusei'

// OS Config API v1beta, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/osconfig/v1beta/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/osconfig/v1beta/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
