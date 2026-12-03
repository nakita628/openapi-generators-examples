import { defineConfig } from 'openapi-to-trpc'

// Conjur 5.3.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/conjur.local/5.3.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/conjur.local/5.3.0/openapi.yaml', schema: 'valibot' })
