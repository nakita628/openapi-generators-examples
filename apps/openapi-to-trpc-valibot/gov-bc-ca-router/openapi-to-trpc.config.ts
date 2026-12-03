import { defineConfig } from 'openapi-to-trpc'

// BC Route Planner REST API 2.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/gov.bc.ca/router/2.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/gov.bc.ca/router/2.0.0/openapi.yaml', schema: 'valibot' })
