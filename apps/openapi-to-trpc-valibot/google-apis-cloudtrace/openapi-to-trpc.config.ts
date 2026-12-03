import { defineConfig } from 'openapi-to-trpc'

// Cloud Trace API v2beta1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/cloudtrace/v2beta1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/cloudtrace/v2beta1/openapi.yaml', schema: 'valibot' })
