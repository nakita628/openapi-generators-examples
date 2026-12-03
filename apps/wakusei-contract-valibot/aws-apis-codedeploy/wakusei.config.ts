import { defineConfig } from 'wakusei'

// AWS CodeDeploy 2014-10-06, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/codedeploy/2014-10-06/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/codedeploy/2014-10-06/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
