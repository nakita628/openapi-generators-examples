import { defineConfig } from 'wakusei'

// Doc Converter 0.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/presalytics.io/converter/0.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/presalytics.io/converter/0.1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
