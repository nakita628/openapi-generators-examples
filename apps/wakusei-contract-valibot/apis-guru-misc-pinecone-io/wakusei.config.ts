import { defineConfig } from 'wakusei'

export default defineConfig({
  // Pinecone API 20230401.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/pinecone.io/20230401.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/pinecone.io/20230401.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
