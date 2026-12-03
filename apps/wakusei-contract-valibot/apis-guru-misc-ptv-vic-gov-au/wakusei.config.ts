import { defineConfig } from 'wakusei'

export default defineConfig({
  // PTV Timetable API - Version 3 v3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/ptv.vic.gov.au/v3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/ptv.vic.gov.au/v3/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
