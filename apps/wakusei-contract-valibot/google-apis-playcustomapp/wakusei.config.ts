import { defineConfig } from 'wakusei'

export default defineConfig({
  // Google Play Custom App Publishing API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/playcustomapp/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/playcustomapp/v1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
