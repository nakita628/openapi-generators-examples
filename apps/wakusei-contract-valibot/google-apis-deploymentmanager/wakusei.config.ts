import { defineConfig } from 'wakusei'

export default defineConfig({
  // Cloud Deployment Manager V2 API v2beta, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/deploymentmanager/v2beta/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/deploymentmanager/v2beta/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
