import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Directory Service 2015-04-16, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/ds/2015-04-16/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/ds/2015-04-16/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
