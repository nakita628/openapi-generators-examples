import { defineConfig } from 'openapi-to-trpc'

// AWS CodeDeploy 2014-10-06, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/codedeploy/2014-10-06/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/codedeploy/2014-10-06/openapi.yaml', schema: 'valibot' })
