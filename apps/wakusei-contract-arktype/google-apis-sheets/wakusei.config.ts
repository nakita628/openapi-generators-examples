import { defineConfig } from 'wakusei'

// Google Sheets API v4, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/sheets/v4/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/sheets/v4/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
