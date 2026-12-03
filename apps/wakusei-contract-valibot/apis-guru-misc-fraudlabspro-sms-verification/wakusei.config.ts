import { defineConfig } from 'wakusei'

// FraudLabs Pro SMS Verification 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/fraudlabspro.com/sms-verification/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/fraudlabspro.com/sms-verification/1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
