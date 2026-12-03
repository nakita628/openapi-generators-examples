import { defineConfig } from 'wakusei'

// Barcode API 1.5, official OpenAPI spec:
// https://api.apis.guru/v2/specs/fungenerators.com/barcode/1.5/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/fungenerators.com/barcode/1.5/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
