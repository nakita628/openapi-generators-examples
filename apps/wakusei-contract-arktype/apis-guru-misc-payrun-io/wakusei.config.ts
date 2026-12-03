import { defineConfig } from 'wakusei'

// PayRun.IO 22.23.10.42, official OpenAPI spec:
// https://api.apis.guru/v2/specs/payrun.io/22.23.10.42/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/payrun.io/22.23.10.42/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
