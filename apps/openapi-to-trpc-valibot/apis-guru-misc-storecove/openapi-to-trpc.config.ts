import { defineConfig } from 'openapi-to-trpc'

// Storecove API 2.0.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/storecove.com/2.0.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/storecove.com/2.0.1/openapi.yaml', schema: 'valibot' })
