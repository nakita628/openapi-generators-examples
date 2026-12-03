import { defineConfig } from 'wakusei'

export default defineConfig({
  // Zapier Natural Language Actions (NLA) API - Beta 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/zapier.com/nla/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/zapier.com/nla/1.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
