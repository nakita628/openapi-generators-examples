import { defineConfig } from 'wakusei'

export default defineConfig({
  // Properties 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/CRM/Properties/Rollouts/145899/2026-09/properties.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CRM/Properties/Rollouts/145899/2026-09/properties.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
