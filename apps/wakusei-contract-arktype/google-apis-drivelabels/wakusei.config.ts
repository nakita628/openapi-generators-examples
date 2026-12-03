import { defineConfig } from 'wakusei'

export default defineConfig({
  // Drive Labels API v2beta, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/drivelabels/v2beta/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/drivelabels/v2beta/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
