import { defineConfig } from 'wakusei'

export default defineConfig({
  // LINE Messaging API(Insight) 0.0.1, official OpenAPI spec:
  // https://github.com/line/line-openapi/blob/967498a4e192914679ad0571d5845b29aa9755de/insight.yml
  input: 'https://raw.githubusercontent.com/line/line-openapi/main/insight.yml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
