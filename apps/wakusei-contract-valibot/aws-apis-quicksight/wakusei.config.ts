import { defineConfig } from 'wakusei'

// Amazon QuickSight 2018-04-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/quicksight/2018-04-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/quicksight/2018-04-01/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
