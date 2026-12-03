import { defineConfig } from 'wakusei'

// Amazon QLDB 2019-01-02, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/qldb/2019-01-02/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/qldb/2019-01-02/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
