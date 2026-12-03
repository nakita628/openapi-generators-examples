import { defineConfig } from 'openapi-to-trpc'

// Cloud Video Intelligence API v1p3beta1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/videointelligence/v1p3beta1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/videointelligence/v1p3beta1/openapi.yaml', schema: 'valibot' })
