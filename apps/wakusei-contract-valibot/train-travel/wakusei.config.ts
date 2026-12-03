import { defineConfig } from 'wakusei'

export default defineConfig({
  // Train Travel API 1.0.0, official OpenAPI spec:
  // https://github.com/readmeio/oas-examples/blob/060d4ffbbe63003f923c8cd7268ee39a495cf21f/3.1/json/train-travel.json
  input: 'https://raw.githubusercontent.com/readmeio/oas-examples/main/3.1/json/train-travel.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
