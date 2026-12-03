import { defineConfig } from 'wakusei'

export default defineConfig({
  // Listen API: Podcast Search, Directory, and Insights API 2.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/listennotes.com/2.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/listennotes.com/2.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
