import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Drive Activity API v2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/driveactivity/v2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/driveactivity/v2/openapi.yaml',
  schema: 'valibot',
})
