import { defineConfig } from 'wakusei'

// Amazon WorkDocs 2016-05-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/workdocs/2016-05-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/workdocs/2016-05-01/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
