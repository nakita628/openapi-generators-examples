import { defineConfig } from 'wakusei'

export default defineConfig({
  // Svix API 1.1.1, official OpenAPI spec:
  // https://github.com/svix/svix-webhooks/blob/0f5365b17a9f090f5dfe76dacf2f53d83366dc59/server/openapi.json
  input: 'https://raw.githubusercontent.com/svix/svix-webhooks/main/server/openapi.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
