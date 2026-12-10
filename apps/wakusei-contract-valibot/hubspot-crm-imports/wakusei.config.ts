import { defineConfig } from 'wakusei'

export default defineConfig({
  // CRM Imports 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/c370a675f56cff72113edf3c4e62fc4db079317a/PublicApiSpecs/CRM/Imports/Rollouts/144903/2026-09/imports.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CRM/Imports/Rollouts/144903/2026-09/imports.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
