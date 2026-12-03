import { defineConfig } from 'openapi-to-trpc'

// CircleCI API v2, official OpenAPI spec:
// https://circleci.com/api/v2/openapi.json
export default defineConfig({ input: 'https://circleci.com/api/v2/openapi.json', schema: 'valibot' })
