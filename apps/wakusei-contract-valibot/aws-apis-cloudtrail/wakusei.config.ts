import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS CloudTrail 2013-11-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/cloudtrail/2013-11-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/cloudtrail/2013-11-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
