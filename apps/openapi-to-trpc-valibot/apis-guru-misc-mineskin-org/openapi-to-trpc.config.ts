import { defineConfig } from 'openapi-to-trpc'

// MineSkin API 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/mineskin.org/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/mineskin.org/1.0.0/openapi.yaml', schema: 'valibot' })
