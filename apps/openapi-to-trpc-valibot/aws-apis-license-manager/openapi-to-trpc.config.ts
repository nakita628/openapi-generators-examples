import { defineConfig } from 'openapi-to-trpc'

// AWS License Manager 2018-08-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/license-manager/2018-08-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/license-manager/2018-08-01/openapi.yaml', schema: 'valibot' })
