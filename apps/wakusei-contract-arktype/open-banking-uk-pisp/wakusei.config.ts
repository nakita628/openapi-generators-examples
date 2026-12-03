import { defineConfig } from 'wakusei'

// Payment Initiation API 4.0.1, official OpenAPI spec:
// https://github.com/OpenBankingUK/read-write-api-specs/blob/484a1795680d9852600247878b9fd2bfe584c0aa/dist/openapi/payment-initiation-openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/OpenBankingUK/read-write-api-specs/master/dist/openapi/payment-initiation-openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
