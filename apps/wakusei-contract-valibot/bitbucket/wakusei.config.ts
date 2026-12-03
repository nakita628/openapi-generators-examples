import { defineConfig } from 'wakusei'

// Bitbucket API 2.0, official OpenAPI spec:
// https://developer.atlassian.com/cloud/bitbucket/swagger.v3.json
export default defineConfig({ input: 'https://developer.atlassian.com/cloud/bitbucket/swagger.v3.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
