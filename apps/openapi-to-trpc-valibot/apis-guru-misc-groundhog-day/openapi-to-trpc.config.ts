import { defineConfig } from 'openapi-to-trpc'

// Groundhog Day API 1.2.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/groundhog-day.com/1.2.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/groundhog-day.com/1.2.1/openapi.yaml', schema: 'valibot' })
