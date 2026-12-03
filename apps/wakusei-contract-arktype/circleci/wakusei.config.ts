import { defineConfig } from 'wakusei'

// CircleCI API v2, official OpenAPI spec:
// https://circleci.com/api/v2/openapi.json
export default defineConfig({ input: 'https://circleci.com/api/v2/openapi.json', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
