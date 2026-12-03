import { defineConfig } from 'wakusei'

export default defineConfig({
  // Dataflow Kit Web Scraper 1.3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/dataflowkit.com/1.3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/dataflowkit.com/1.3/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
