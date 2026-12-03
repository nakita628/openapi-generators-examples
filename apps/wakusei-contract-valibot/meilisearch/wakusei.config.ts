import { defineConfig } from 'wakusei'

export default defineConfig({
  // meilisearch 1.15.2, official OpenAPI spec:
  // https://github.com/meilisearch/open-api/blob/0b0b0fdbb9d5821ec018a3db2777986a231eec37/open-api.json
  input: 'https://raw.githubusercontent.com/meilisearch/open-api/main/open-api.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
