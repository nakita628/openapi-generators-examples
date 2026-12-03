import { defineConfig } from 'openapi-to-trpc'

// Migration Center API v1alpha1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/migrationcenter/v1alpha1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/migrationcenter/v1alpha1/openapi.yaml', schema: 'valibot' })
