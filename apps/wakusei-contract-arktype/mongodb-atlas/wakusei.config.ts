import { defineConfig } from 'wakusei'

export default defineConfig({
  // MongoDB Atlas Administration API 2.0, official OpenAPI spec:
  // https://github.com/mongodb/openapi/blob/4ab13ef3d340a1fb2c3be4d22bbeaed8139c56e5/openapi/v2.yaml
  input: 'https://raw.githubusercontent.com/mongodb/openapi/main/openapi/v2.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
