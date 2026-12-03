import { defineConfig } from 'wakusei'

export default defineConfig({
  // FinSpace User Environment Management service 2021-03-12, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/finspace/2021-03-12/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/finspace/2021-03-12/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
