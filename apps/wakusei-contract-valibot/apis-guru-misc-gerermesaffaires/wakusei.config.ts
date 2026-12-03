import { defineConfig } from 'wakusei'

export default defineConfig({
  // GererMesAffaires {REST:API} 1.0.6, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gerermesaffaires.com/1.0.6/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gerermesaffaires.com/1.0.6/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
