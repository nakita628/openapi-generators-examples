import { defineConfig } from 'wakusei'

export default defineConfig({
  // Mailchimp Transactional API 1.4.0, official OpenAPI spec:
  // https://github.com/mailchimp/mailchimp-client-lib-codegen/blob/74feb256f8ba8bb9d5a322de83c92b42306831fd/spec/transactional.openapi.json
  input: 'https://raw.githubusercontent.com/mailchimp/mailchimp-client-lib-codegen/main/spec/transactional.openapi.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
