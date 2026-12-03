import { defineConfig } from 'wakusei'

// MailboxValidator Free Email Checker 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/mailboxvalidator.com/checker/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/mailboxvalidator.com/checker/1.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
