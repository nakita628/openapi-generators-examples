import { defineConfig } from 'wakusei'

export default defineConfig({
  // ProxyKingdom-Api v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/proxykingdom.com/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/proxykingdom.com/v1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
