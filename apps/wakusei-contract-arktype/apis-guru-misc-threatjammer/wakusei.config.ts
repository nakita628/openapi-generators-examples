import { defineConfig } from 'wakusei'

export default defineConfig({
  // ThreatJammer.com User API 1.2.20, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/threatjammer.com/1.2.20/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/threatjammer.com/1.2.20/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
