import { defineConfig } from 'wakusei'

export default defineConfig({
  // Scheduler Meetings 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/c370a675f56cff72113edf3c4e62fc4db079317a/PublicApiSpecs/Scheduler/Meetings/Rollouts/177892/2026-09/meetings.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Scheduler/Meetings/Rollouts/177892/2026-09/meetings.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
