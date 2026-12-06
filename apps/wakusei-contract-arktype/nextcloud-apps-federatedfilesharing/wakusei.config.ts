import { defineConfig } from 'wakusei'

export default defineConfig({
  // federatedfilesharing 0.0.1, official OpenAPI spec:
  // https://github.com/nextcloud/server/blob/461d3ebd785530d80b7e01bcf42951c73e243b6e/apps/federatedfilesharing/openapi.json
  input: 'https://raw.githubusercontent.com/nextcloud/server/master/apps/federatedfilesharing/openapi.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
