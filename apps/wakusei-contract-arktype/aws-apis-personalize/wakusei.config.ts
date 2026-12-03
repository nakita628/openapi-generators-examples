import { defineConfig } from 'wakusei'

// Amazon Personalize 2018-05-22, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/personalize/2018-05-22/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/personalize/2018-05-22/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
