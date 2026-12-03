import { defineConfig } from 'wakusei'

export default defineConfig({
  // Growth Services v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/i-cue.solutions/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/i-cue.solutions/v1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
