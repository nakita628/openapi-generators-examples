import { defineConfig } from 'wakusei'

// HRIS API 9.3.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apideck.com/hris/9.3.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apideck.com/hris/9.3.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
