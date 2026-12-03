import { defineConfig } from 'wakusei'

// Google Play Game Management v1management, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/gamesManagement/v1management/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/gamesManagement/v1management/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
