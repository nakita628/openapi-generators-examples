import { defineConfig } from 'wakusei'

export default defineConfig({
  // Goa State Board of Secondary and Higher Secondary Education, Goa 3.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apisetu.gov.in/gbshse/3.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/gbshse/3.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
