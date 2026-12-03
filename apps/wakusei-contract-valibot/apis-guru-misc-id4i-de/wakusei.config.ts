import { defineConfig } from 'wakusei'

export default defineConfig({
  // ID4i API 1.0.2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/id4i.de/1.0.2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/id4i.de/1.0.2/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
