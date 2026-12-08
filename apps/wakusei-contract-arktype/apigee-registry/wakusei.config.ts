import { defineConfig } from 'wakusei'

export default defineConfig({
  // Registry API 0.0.1, official OpenAPI spec:
  // https://github.com/apigee/registry/blob/9a68b6d65c4047497d7782cd49c65fa655efdad9/openapi.yaml
  input: 'https://raw.githubusercontent.com/apigee/registry/main/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
