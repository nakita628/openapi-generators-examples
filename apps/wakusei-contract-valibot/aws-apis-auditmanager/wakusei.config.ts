import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Audit Manager 2017-07-25, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/auditmanager/2017-07-25/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/auditmanager/2017-07-25/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
