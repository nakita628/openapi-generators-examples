import { defineConfig } from 'openapi-to-trpc'

// OSDB REST API v1 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/openlinksw.com/osdb/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/openlinksw.com/osdb/1.0.0/openapi.yaml', schema: 'valibot' })
