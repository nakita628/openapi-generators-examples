import { defineConfig } from 'wakusei'

export default defineConfig({
  // Langfuse API 4, official OpenAPI spec:
  // https://github.com/langfuse/langfuse/blob/896d83e7f7b0887a54e6d3d7807ca5a2d1c6088e/web/public/generated/api/openapi.yml
  input: 'https://raw.githubusercontent.com/langfuse/langfuse/main/web/public/generated/api/openapi.yml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
