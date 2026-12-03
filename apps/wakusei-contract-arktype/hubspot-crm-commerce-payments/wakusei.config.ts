import { defineConfig } from 'wakusei'

export default defineConfig({
  // CRM Commerce Payments 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/CRM/Commerce%20Payments/Rollouts/321895/2026-09/commercePayments.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CRM/Commerce%20Payments/Rollouts/321895/2026-09/commercePayments.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
