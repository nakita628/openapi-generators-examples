import { defineConfig } from 'wakusei'

// nFusion Solutions Market Data API 1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/nfusionsolutions.biz/1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/nfusionsolutions.biz/1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
