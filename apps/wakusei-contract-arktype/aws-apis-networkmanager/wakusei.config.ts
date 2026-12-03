import { defineConfig } from 'wakusei'

// AWS Network Manager 2019-07-05, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/networkmanager/2019-07-05/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/networkmanager/2019-07-05/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
