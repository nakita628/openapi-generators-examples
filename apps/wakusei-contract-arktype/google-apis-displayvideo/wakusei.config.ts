import { defineConfig } from 'wakusei'

// Display & Video 360 API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/displayvideo/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/displayvideo/v2/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
