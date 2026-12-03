import { defineConfig } from 'wakusei'

export default defineConfig({
  // DoubleClick Bid Manager API v1.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/doubleclickbidmanager/v1.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/doubleclickbidmanager/v1.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
