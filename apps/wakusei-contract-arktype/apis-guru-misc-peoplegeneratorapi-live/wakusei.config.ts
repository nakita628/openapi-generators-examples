import { defineConfig } from 'wakusei'

export default defineConfig({
  // OpenAPI definition v0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/peoplegeneratorapi.live/v0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/peoplegeneratorapi.live/v0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
