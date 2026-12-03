import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // AWS IoT Jobs Data Plane 2017-09-29, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/iot-jobs-data/2017-09-29/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/iot-jobs-data/2017-09-29/openapi.yaml',
  schema: 'valibot',
})
