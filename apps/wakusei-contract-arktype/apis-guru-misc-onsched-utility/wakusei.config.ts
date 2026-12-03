import { defineConfig } from 'wakusei'

export default defineConfig({
  // OnSched API Utility v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/onsched.com/utility/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/onsched.com/utility/v1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
