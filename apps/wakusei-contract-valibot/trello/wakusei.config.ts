import { defineConfig } from 'wakusei'

export default defineConfig({
  // Trello REST API 0.0.1, official OpenAPI spec:
  // https://developer.atlassian.com/cloud/trello/swagger.v3.json
  input: 'https://developer.atlassian.com/cloud/trello/swagger.v3.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
