import { defineConfig } from 'wakusei'

// WebScraping.AI 2.0.7, official OpenAPI spec:
// https://api.apis.guru/v2/specs/webscraping.ai/2.0.7/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/webscraping.ai/2.0.7/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
