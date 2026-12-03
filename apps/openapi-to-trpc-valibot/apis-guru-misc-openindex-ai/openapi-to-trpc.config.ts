import { defineConfig } from 'openapi-to-trpc'

// OpenIndex Retrieval Plugin API 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/openindex.ai/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/openindex.ai/1.0.0/openapi.yaml', schema: 'valibot' })
