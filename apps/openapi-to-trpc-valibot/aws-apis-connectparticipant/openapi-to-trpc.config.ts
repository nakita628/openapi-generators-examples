import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Amazon Connect Participant Service 2018-09-07, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/connectparticipant/2018-09-07/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/connectparticipant/2018-09-07/openapi.yaml',
  schema: 'valibot',
})
