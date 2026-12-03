import { defineConfig } from 'openapi-to-trpc'

// Recommendations AI (Beta) v1beta1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/recommendationengine/v1beta1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/recommendationengine/v1beta1/openapi.yaml', schema: 'valibot' })
