import { defineConfig } from 'wakusei'

// Support API 2.0.0, official OpenAPI spec:
// https://developer.zendesk.com/zendesk/oas.yaml
export default defineConfig({ input: 'https://developer.zendesk.com/zendesk/oas.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
