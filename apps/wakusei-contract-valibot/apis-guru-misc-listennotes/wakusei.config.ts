import { defineConfig } from 'wakusei'

// Listen API: Podcast Search, Directory, and Insights API 2.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/listennotes.com/2.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/listennotes.com/2.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
