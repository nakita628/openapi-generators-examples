import { defineConfig } from 'wakusei'

export default defineConfig({
  // API Reference - Ideal Postcodes 3.7.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/ideal-postcodes.co.uk/3.7.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/ideal-postcodes.co.uk/3.7.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
