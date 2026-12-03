import { defineConfig } from 'wakusei'

export default defineConfig({
  // Traccar 5.6, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/traccar.org/5.6/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/traccar.org/5.6/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
