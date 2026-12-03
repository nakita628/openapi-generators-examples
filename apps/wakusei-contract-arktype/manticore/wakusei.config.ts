import { defineConfig } from 'wakusei'

export default defineConfig({
  // Manticore Search Client 5.0.0, official OpenAPI spec:
  // https://github.com/manticoresoftware/openapi/blob/898ef4134263e6567038b93f9b285ffcb2c1c76e/manticore.yml
  input: 'https://raw.githubusercontent.com/manticoresoftware/openapi/master/manticore.yml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
