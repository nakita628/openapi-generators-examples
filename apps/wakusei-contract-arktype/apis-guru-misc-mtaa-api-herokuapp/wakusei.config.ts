import { defineConfig } from 'wakusei'

// Mtaa API Documentation 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/mtaa-api.herokuapp.com/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/mtaa-api.herokuapp.com/1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
