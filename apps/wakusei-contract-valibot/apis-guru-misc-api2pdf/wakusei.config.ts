import { defineConfig } from 'wakusei'

export default defineConfig({
  // Api2Pdf - PDF Generation, Powered by AWS Lambda 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/api2pdf.com/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/api2pdf.com/1.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
