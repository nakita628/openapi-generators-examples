import { defineConfig } from 'wakusei'

export default defineConfig({
  // Cloud Video Intelligence API v1p3beta1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/videointelligence/v1p3beta1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/videointelligence/v1p3beta1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
