import { defineConfig } from 'wakusei'

// API Gateway API v1alpha2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/apigateway/v1alpha2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/apigateway/v1alpha2/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
