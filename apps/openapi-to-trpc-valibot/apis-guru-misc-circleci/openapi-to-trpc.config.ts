import { defineConfig } from 'openapi-to-trpc'

// CircleCI REST API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/circleci.com/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/circleci.com/v1/openapi.yaml', schema: 'valibot' })
