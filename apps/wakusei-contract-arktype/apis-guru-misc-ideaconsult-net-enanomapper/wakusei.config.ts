import { defineConfig } from 'wakusei'

// eNanoMapper database 4.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ideaconsult.net/enanomapper/4.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ideaconsult.net/enanomapper/4.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
