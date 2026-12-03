import { defineConfig } from 'openapi-to-trpc'

// AWS IoT Things Graph 2018-09-06, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/iotthingsgraph/2018-09-06/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotthingsgraph/2018-09-06/openapi.yaml', schema: 'valibot' })
