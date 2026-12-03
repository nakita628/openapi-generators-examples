import { defineConfig } from 'wakusei'

// Amazon Elastic Block Store 2019-11-02, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/ebs/2019-11-02/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/ebs/2019-11-02/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
