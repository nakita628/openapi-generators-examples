import { defineConfig } from 'wakusei'

export default defineConfig({
  // Health Data Consent Manager 0.5, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/ndhm.gov.in/ndhm-cm/0.5/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/ndhm.gov.in/ndhm-cm/0.5/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
