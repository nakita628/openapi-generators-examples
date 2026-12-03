import { defineConfig } from 'wakusei'

export default defineConfig({
  // KeyServ 1.4.5, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/keyserv.solutions/1.4.5/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/keyserv.solutions/1.4.5/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
