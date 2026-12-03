import { defineConfig } from 'wakusei'

export default defineConfig({
  // PagerDuty API 2.0.0, official OpenAPI spec:
  // https://github.com/PagerDuty/api-schema/blob/229d990fd0c8916df2254340088a3e559afc055e/reference/REST/openapiv3.json
  input: 'https://raw.githubusercontent.com/PagerDuty/api-schema/main/reference/REST/openapiv3.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
