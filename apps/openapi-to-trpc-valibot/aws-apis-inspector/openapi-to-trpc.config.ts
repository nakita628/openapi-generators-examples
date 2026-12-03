import { defineConfig } from 'openapi-to-trpc'

// Amazon Inspector 2016-02-16, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/inspector/2016-02-16/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/inspector/2016-02-16/openapi.yaml', schema: 'valibot' })
