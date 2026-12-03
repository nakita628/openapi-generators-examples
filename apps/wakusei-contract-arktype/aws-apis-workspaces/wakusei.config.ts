import { defineConfig } from 'wakusei'

// Amazon WorkSpaces 2015-04-08, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/workspaces/2015-04-08/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/workspaces/2015-04-08/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
