import { defineConfig } from 'wakusei'

// College Football Data API 4.4.12, official OpenAPI spec:
// https://api.apis.guru/v2/specs/collegefootballdata.com/4.4.12/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/collegefootballdata.com/4.4.12/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
