import { defineConfig } from 'wakusei'

export default defineConfig({
  // Wolfram v0.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/wolframalpha.com/v0.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/wolframalpha.com/v0.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
