import { defineConfig } from 'openapi-to-trpc'

// Service Control API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/servicecontrol/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/servicecontrol/v2/openapi.yaml', schema: 'valibot' })
