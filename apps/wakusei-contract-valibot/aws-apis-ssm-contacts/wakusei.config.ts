import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Systems Manager Incident Manager Contacts 2021-05-03, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/ssm-contacts/2021-05-03/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/ssm-contacts/2021-05-03/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
