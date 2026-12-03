import { defineConfig } from 'wakusei'

export default defineConfig({
  // Xero Payroll AU API 2.0 20.1.0, official OpenAPI spec:
  // https://github.com/XeroAPI/Xero-OpenAPI/blob/cad38324682120cf646043331583cd1e146e7d63/xero-payroll-au-v2.yaml
  input: 'https://raw.githubusercontent.com/XeroAPI/Xero-OpenAPI/master/xero-payroll-au-v2.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
