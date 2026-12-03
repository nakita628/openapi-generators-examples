import { defineConfig } from 'openapi-to-trpc'

// DriveBC's Open511 API 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/gov.bc.ca/open511/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/gov.bc.ca/open511/1.0.0/openapi.yaml', schema: 'valibot' })
