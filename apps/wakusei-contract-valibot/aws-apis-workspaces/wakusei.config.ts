import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon WorkSpaces 2015-04-08, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/workspaces/2015-04-08/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/workspaces/2015-04-08/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
