import { defineConfig } from 'wakusei'

export default defineConfig({
  // Bitbucket API 2.0, official OpenAPI spec:
  // https://developer.atlassian.com/cloud/bitbucket/swagger.v3.json
  input: 'https://developer.atlassian.com/cloud/bitbucket/swagger.v3.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
