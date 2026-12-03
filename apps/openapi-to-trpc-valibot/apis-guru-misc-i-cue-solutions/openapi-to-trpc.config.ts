import { defineConfig } from 'openapi-to-trpc'

// Growth Services v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/i-cue.solutions/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/i-cue.solutions/v1/openapi.yaml', schema: 'valibot' })
