import { defineConfig } from 'wakusei'

export default defineConfig({
  // Paddle API 1.0, official OpenAPI spec:
  // https://github.com/PaddleHQ/paddle-openapi/blob/c8207382fa0fa660620a02a23a6a2806ae8894fb/v1/openapi.yaml
  input: 'https://raw.githubusercontent.com/PaddleHQ/paddle-openapi/main/v1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
