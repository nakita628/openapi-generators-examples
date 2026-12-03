import { defineConfig } from 'openapi-to-trpc'

// Cloud IoT API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/cloudiot/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/cloudiot/v1/openapi.yaml', schema: 'valibot' })
