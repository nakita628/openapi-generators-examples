import { defineConfig } from 'openapi-to-trpc'

// World Time API 20210108, official OpenAPI spec:
// https://api.apis.guru/v2/specs/worldtimeapi.org/20210108/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/worldtimeapi.org/20210108/openapi.yaml', schema: 'valibot' })
