import { defineConfig } from 'wakusei'

export default defineConfig({
  // Chomp Food Database API Documentation 1.0.0-oas3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/chompthis.com/1.0.0-oas3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/chompthis.com/1.0.0-oas3/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
