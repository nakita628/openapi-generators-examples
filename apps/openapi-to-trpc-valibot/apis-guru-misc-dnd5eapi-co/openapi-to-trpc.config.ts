import { defineConfig } from 'openapi-to-trpc'

// D&D 5e API 0.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/dnd5eapi.co/0.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/dnd5eapi.co/0.1/openapi.yaml', schema: 'valibot' })
