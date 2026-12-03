import { defineConfig } from 'wakusei'

export default defineConfig({
  // Qakka v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apache.org/qakka/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apache.org/qakka/v1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
