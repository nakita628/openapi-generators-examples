import { defineConfig } from 'wakusei'

// LaunchDarkly REST API 2.0, official OpenAPI spec:
// https://app.launchdarkly.com/api/v2/openapi.json
export default defineConfig({ input: 'https://app.launchdarkly.com/api/v2/openapi.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
