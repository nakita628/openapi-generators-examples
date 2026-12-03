import { defineConfig } from 'wakusei'

export default defineConfig({
  // Aggregators API Service 0.6-99cfdac, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/zeno.fm/0.6-99cfdac/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/zeno.fm/0.6-99cfdac/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
