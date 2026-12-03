import { defineConfig } from 'wakusei'

export default defineConfig({
  // Svix API 1.4, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/svix.com/1.4/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/svix.com/1.4/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
