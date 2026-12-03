import { defineConfig } from 'wakusei'

// Google Cloud Support API v2beta, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/cloudsupport/v2beta/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/cloudsupport/v2beta/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
