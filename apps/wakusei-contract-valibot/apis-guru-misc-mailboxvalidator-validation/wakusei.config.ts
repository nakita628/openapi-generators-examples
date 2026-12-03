import { defineConfig } from 'wakusei'

// MailboxValidator Email Validation 0.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/mailboxvalidator.com/validation/0.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/mailboxvalidator.com/validation/0.1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
