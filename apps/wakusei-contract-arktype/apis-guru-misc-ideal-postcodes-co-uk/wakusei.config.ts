import { defineConfig } from 'wakusei'

// API Reference - Ideal Postcodes 3.7.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ideal-postcodes.co.uk/3.7.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ideal-postcodes.co.uk/3.7.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
