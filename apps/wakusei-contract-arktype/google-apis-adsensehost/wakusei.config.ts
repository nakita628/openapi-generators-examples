import { defineConfig } from 'wakusei'

// AdSense Host API v4.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/adsensehost/v4.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/adsensehost/v4.1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
