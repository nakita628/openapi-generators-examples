import { defineConfig } from 'wakusei'

// Amazon Chime 2018-05-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/chime/2018-05-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/chime/2018-05-01/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
