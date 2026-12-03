import { defineConfig } from 'wakusei'

export default defineConfig({
  // Reviews and Ratings API 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/vtex.local/Reviews-and-Ratings-API/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/vtex.local/Reviews-and-Ratings-API/1.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
