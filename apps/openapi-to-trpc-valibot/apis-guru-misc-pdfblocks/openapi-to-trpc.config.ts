import { defineConfig } from 'openapi-to-trpc'

// PDF Blocks API 1.5.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/pdfblocks.com/1.5.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/pdfblocks.com/1.5.0/openapi.yaml', schema: 'valibot' })
