import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Systems Manager Incident Manager 2018-05-10, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/ssm-incidents/2018-05-10/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/ssm-incidents/2018-05-10/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
