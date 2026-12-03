import { defineConfig } from 'wakusei'

// LIFF server API 1.0.0, official OpenAPI spec:
// https://github.com/line/line-openapi/blob/967498a4e192914679ad0571d5845b29aa9755de/liff.yml
export default defineConfig({ input: 'https://raw.githubusercontent.com/line/line-openapi/main/liff.yml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
