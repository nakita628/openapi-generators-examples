import { defineConfig } from 'wakusei'

export default defineConfig({
  // MIMIC REST API 21.00, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gambitcomm.local/mimic/21.00/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gambitcomm.local/mimic/21.00/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
