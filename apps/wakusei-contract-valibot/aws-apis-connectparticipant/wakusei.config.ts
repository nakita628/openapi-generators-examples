import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Connect Participant Service 2018-09-07, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/connectparticipant/2018-09-07/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/connectparticipant/2018-09-07/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
