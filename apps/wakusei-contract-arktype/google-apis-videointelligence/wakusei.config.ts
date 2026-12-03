import { defineConfig } from 'wakusei'

// Cloud Video Intelligence API v1p3beta1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/videointelligence/v1p3beta1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/videointelligence/v1p3beta1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
