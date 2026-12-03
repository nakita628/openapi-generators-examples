import { defineConfig } from 'wakusei'

// VA Forms 0.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/va.gov/forms/0.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/va.gov/forms/0.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
