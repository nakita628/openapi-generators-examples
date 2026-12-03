import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon WorkMail Message Flow 2019-05-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/workmailmessageflow/2019-05-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/workmailmessageflow/2019-05-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
