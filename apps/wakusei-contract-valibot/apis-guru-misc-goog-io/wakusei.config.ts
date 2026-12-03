import { defineConfig } from 'wakusei'

export default defineConfig({
  // goog.io | Unoffical Google Search API 0.1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/goog.io/0.1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/goog.io/0.1.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
