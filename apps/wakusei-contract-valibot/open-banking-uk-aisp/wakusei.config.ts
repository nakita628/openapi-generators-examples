import { defineConfig } from 'wakusei'

export default defineConfig({
  // Account and Transaction API Specification 4.0.1, official OpenAPI spec:
  // https://github.com/OpenBankingUK/read-write-api-specs/blob/484a1795680d9852600247878b9fd2bfe584c0aa/dist/openapi/account-info-openapi.yaml
  input: 'https://raw.githubusercontent.com/OpenBankingUK/read-write-api-specs/master/dist/openapi/account-info-openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
