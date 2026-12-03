import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Coolify 0.1, official OpenAPI spec:
  // https://raw.githubusercontent.com/coollabsio/coolify/v4.x/openapi.yaml
  input: 'https://raw.githubusercontent.com/coollabsio/coolify/v4.x/openapi.yaml',
  schema: 'valibot',
})
