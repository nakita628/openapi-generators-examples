import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Support 2013-04-15, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/support/2013-04-15/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/support/2013-04-15/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
