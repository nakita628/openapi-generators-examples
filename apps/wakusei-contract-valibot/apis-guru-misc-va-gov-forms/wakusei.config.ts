import { defineConfig } from 'wakusei'

export default defineConfig({
  // VA Forms 0.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/va.gov/forms/0.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/va.gov/forms/0.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
