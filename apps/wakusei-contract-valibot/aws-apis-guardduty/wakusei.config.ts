import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon GuardDuty 2017-11-28, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/guardduty/2017-11-28/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/guardduty/2017-11-28/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
