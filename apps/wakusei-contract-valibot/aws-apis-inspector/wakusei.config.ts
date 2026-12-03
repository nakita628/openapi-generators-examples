import { defineConfig } from 'wakusei'

// Amazon Inspector 2016-02-16, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/inspector/2016-02-16/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/inspector/2016-02-16/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
