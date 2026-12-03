import { defineConfig } from 'wakusei'

// WorkBC Job Posting API 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/gov.bc.ca/jobposting/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/gov.bc.ca/jobposting/1.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
