import { defineConfig } from 'wakusei'

// Personnel Data 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/personio.de/personnel/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/personio.de/personnel/1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
