import { defineConfig } from 'openapi-to-trpc'

// AWS CodeStar Notifications 2019-10-15, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/codestar-notifications/2019-10-15/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/codestar-notifications/2019-10-15/openapi.yaml', schema: 'valibot' })
