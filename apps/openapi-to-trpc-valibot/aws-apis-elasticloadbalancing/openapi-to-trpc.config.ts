import { defineConfig } from 'openapi-to-trpc'

// Elastic Load Balancing 2012-06-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/elasticloadbalancing/2012-06-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/elasticloadbalancing/2012-06-01/openapi.yaml', schema: 'valibot' })
