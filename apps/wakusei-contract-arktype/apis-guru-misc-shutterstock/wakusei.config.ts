import { defineConfig } from 'wakusei'

// Shutterstock API Explorer 1.1.32, official OpenAPI spec:
// https://api.apis.guru/v2/specs/shutterstock.com/1.1.32/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/shutterstock.com/1.1.32/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
