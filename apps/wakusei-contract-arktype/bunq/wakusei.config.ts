import { defineConfig } from 'wakusei'

export default defineConfig({
  // bunq API 1.0, official OpenAPI spec:
  // https://github.com/bunq/doc/blob/da80428ebcb5473a37af49e1d95a63bfde4e2d65/swagger.json
  input: 'https://raw.githubusercontent.com/bunq/doc/master/swagger.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
