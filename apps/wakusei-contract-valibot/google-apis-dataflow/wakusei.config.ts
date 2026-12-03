import { defineConfig } from 'wakusei'

export default defineConfig({
  // Dataflow API v1b3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/dataflow/v1b3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/dataflow/v1b3/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
