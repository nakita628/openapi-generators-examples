import { defineConfig } from 'wakusei'

export default defineConfig({
  // Support API 2.0.0, official OpenAPI spec:
  // https://developer.zendesk.com/zendesk/oas.yaml
  input: 'https://developer.zendesk.com/zendesk/oas.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
