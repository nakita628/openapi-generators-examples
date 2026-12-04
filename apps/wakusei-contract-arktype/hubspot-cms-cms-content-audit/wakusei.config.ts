import { defineConfig } from 'wakusei'

export default defineConfig({
  // Cms Content Audit 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/13f6d6cf49c5e8c8e49c8d9800beba1e72578052/PublicApiSpecs/CMS/Cms%20Content%20Audit/Rollouts/144888/2026-09/cmsContentAudit.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CMS/Cms%20Content%20Audit/Rollouts/144888/2026-09/cmsContentAudit.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
