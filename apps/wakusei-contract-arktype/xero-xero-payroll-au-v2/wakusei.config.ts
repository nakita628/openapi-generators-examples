import { defineConfig } from 'wakusei'

export default defineConfig({
  // Xero Payroll AU API 2.0 21.0.0, official OpenAPI spec:
  // https://github.com/XeroAPI/Xero-OpenAPI/blob/154bf85f474d233d4d65d224690774e5e2504b95/xero-payroll-au-v2.yaml
  input: 'https://raw.githubusercontent.com/XeroAPI/Xero-OpenAPI/master/xero-payroll-au-v2.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
