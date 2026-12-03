import { defineConfig } from 'wakusei'

// Trello REST API 0.0.1, official OpenAPI spec:
// https://developer.atlassian.com/cloud/trello/swagger.v3.json
export default defineConfig({ input: 'https://developer.atlassian.com/cloud/trello/swagger.v3.json', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
