import { defineConfig } from 'wakusei'

export default defineConfig({
  // Nookipedia 1.5.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/dodo.ac/1.5.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/dodo.ac/1.5.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
