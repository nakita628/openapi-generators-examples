import { defineConfig } from 'wakusei'

export default defineConfig({
  // Lucidtech API 2023-03-01T16:45:37Z, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/webflow.com/2023-03-01T164537Z/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/webflow.com/2023-03-01T164537Z/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
