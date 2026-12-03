import { defineConfig } from 'openapi-to-trpc'

// Cloud Life Sciences API v2beta, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/lifesciences/v2beta/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/lifesciences/v2beta/openapi.yaml', schema: 'valibot' })
