import { defineConfig } from 'wakusei'

// AWS App Mesh 2019-01-25, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/appmesh/2019-01-25/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/appmesh/2019-01-25/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
