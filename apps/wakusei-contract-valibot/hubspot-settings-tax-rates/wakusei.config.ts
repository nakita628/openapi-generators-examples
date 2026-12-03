import { defineConfig } from 'wakusei'

// Settings Tax Rates 2026-09, official OpenAPI spec:
// https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/Settings/Tax%20Rates/Rollouts/207908/2026-09/taxRates.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Settings/Tax%20Rates/Rollouts/207908/2026-09/taxRates.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
