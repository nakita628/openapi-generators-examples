import { defineConfig } from 'wakusei'

export default defineConfig({
  // WorkBC Job Posting API 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gov.bc.ca/jobposting/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gov.bc.ca/jobposting/1.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
