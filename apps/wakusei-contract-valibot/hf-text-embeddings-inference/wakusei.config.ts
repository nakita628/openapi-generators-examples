import { defineConfig } from 'wakusei'

export default defineConfig({
  // Text Embeddings Inference 1.10.0, official OpenAPI spec:
  // https://github.com/huggingface/text-embeddings-inference/blob/96053ddb5bb25d48283d0593597cf3b4a12e7bc5/docs/openapi.json
  input: 'https://raw.githubusercontent.com/huggingface/text-embeddings-inference/main/docs/openapi.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
