import { defineConfig } from 'wakusei'

export default defineConfig({
  // 0.0.1, official OpenAPI spec:
  // https://github.com/usememos/memos/blob/d7c8b6703e101a4eb9a7cc1091adebf7024a26de/proto/gen/openapi.yaml
  input: 'https://raw.githubusercontent.com/usememos/memos/main/proto/gen/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
