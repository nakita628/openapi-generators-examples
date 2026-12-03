import { defineConfig } from 'wakusei'

export default defineConfig({
  // Use a [New Version](https://icons8.github.io/icons8-docs/) Instead 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/icons8.com/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/icons8.com/1.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
