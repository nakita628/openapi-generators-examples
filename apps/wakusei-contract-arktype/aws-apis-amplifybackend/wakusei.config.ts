import { defineConfig } from 'wakusei'

export default defineConfig({
  // AmplifyBackend 2020-08-11, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/amplifybackend/2020-08-11/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/amplifybackend/2020-08-11/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
