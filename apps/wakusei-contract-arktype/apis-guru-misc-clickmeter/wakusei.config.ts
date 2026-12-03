import { defineConfig } from 'wakusei'

// ClickMeter API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/clickmeter.com/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/clickmeter.com/v2/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
