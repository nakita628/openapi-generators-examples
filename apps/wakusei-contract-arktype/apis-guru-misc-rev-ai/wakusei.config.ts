import { defineConfig } from 'wakusei'

export default defineConfig({
  // Asynchronous Speech-To-Text API Documentation v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/rev.ai/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/rev.ai/v1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
