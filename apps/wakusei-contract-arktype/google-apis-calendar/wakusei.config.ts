import { defineConfig } from 'wakusei'

// Calendar API v3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/calendar/v3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/calendar/v3/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
