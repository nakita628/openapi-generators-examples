import { defineConfig } from 'wakusei'

// Amazon Macie 2017-12-19, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/macie/2017-12-19/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/macie/2017-12-19/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
