import { defineConfig } from 'wakusei'

export default defineConfig({
  // Qdrant API master, official OpenAPI spec:
  // https://github.com/qdrant/qdrant/blob/0e7061a7ad2e0660ca7507ad154eb2e95e6f51c6/docs/redoc/master/openapi.json
  input: 'https://raw.githubusercontent.com/qdrant/qdrant/master/docs/redoc/master/openapi.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
