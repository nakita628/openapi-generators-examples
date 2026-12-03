import { defineConfig } from 'wakusei'

export default defineConfig({
  // Enode API 1.3.10, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/enode.io/1.3.10/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/enode.io/1.3.10/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
