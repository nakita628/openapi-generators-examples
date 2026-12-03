import { defineConfig } from 'wakusei'

export default defineConfig({
  // Google Play Game Services Publishing API v1configuration, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/gamesConfiguration/v1configuration/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/gamesConfiguration/v1configuration/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
