import { defineConfig } from 'wakusei'

export default defineConfig({
  // HTTP Bridge API Reference 0.1.0, official OpenAPI spec:
  // https://github.com/strimzi/strimzi-kafka-bridge/blob/cec372d25aa8ef80c11890763c6a6846864f8af5/src/main/resources/openapi.json
  input: 'https://raw.githubusercontent.com/strimzi/strimzi-kafka-bridge/main/src/main/resources/openapi.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
