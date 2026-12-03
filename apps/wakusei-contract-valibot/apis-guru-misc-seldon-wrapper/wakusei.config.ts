import { defineConfig } from 'wakusei'

export default defineConfig({
  // Seldon External API 0.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/seldon.local/wrapper/0.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/seldon.local/wrapper/0.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
