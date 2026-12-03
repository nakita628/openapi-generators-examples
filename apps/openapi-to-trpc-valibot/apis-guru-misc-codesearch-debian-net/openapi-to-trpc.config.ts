import { defineConfig } from 'openapi-to-trpc'

// Debian Code Search 1.4.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/codesearch.debian.net/1.4.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/codesearch.debian.net/1.4.0/openapi.yaml', schema: 'valibot' })
