import { defineConfig } from 'wakusei'

export default defineConfig({
  // NeoWs - (Near Earth Object Web Service) 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/neowsapp.com/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/neowsapp.com/1.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
