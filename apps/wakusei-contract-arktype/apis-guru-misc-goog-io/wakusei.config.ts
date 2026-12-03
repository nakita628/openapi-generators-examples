import { defineConfig } from 'wakusei'

// goog.io | Unoffical Google Search API 0.1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/goog.io/0.1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/goog.io/0.1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
