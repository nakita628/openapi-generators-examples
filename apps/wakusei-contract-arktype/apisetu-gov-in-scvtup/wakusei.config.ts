import { defineConfig } from 'wakusei'

export default defineConfig({
  // UP State Council of Vocational Training, Uttar Pradesh, Uttar Pradesh 3.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apisetu.gov.in/scvtup/3.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/scvtup/3.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
