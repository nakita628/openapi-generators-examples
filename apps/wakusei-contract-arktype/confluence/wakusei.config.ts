import { defineConfig } from 'wakusei'

export default defineConfig({
  // The Confluence Cloud REST API 1.0.0, official OpenAPI spec:
  // https://developer.atlassian.com/cloud/confluence/swagger.v3.json
  input: 'https://developer.atlassian.com/cloud/confluence/swagger.v3.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
