import { defineConfig } from 'wakusei'

export default defineConfig({
  // Story 0.3.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/presalytics.io/story/0.3.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/presalytics.io/story/0.3.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
