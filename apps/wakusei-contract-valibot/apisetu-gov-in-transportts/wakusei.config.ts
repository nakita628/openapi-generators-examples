import { defineConfig } from 'wakusei'

// State Transport Department, Telangana 3.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apisetu.gov.in/transportts/3.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/transportts/3.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
