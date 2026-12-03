import { defineConfig } from 'openapi-to-trpc'

// Interactive documentation for your Premium plan v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/meteosource.com/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/meteosource.com/v1/openapi.yaml', schema: 'valibot' })
