import { defineConfig } from 'openapi-to-trpc'

// Dataproc Metastore API v1beta, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/metastore/v1beta/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/metastore/v1beta/openapi.yaml', schema: 'valibot' })
