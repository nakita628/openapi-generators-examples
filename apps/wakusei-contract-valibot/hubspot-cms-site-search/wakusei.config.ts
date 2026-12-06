import { defineConfig } from 'wakusei'

export default defineConfig({
  // Site Search 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/b7b854e8a067ae5c48b0658c03fa4f26f06c3d02/PublicApiSpecs/CMS/Site%20Search/Rollouts/144890/2026-09/siteSearch.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CMS/Site%20Search/Rollouts/144890/2026-09/siteSearch.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
