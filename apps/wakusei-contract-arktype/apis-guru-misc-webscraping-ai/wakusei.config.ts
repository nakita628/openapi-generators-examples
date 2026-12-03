import { defineConfig } from 'wakusei'

export default defineConfig({
  // WebScraping.AI 2.0.7, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/webscraping.ai/2.0.7/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/webscraping.ai/2.0.7/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
