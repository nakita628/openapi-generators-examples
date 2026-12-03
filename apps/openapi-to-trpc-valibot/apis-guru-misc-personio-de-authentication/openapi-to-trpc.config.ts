import { defineConfig } from 'openapi-to-trpc'

// Authentication 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/personio.de/authentication/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/personio.de/authentication/1.0/openapi.yaml', schema: 'valibot' })
