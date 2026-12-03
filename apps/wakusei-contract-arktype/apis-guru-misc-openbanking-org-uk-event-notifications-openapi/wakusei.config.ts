import { defineConfig } from 'wakusei'

// Event Notification API Specification - TPP Endpoints 3.1.7, official OpenAPI spec:
// https://api.apis.guru/v2/specs/openbanking.org.uk/event-notifications-openapi/3.1.7/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/openbanking.org.uk/event-notifications-openapi/3.1.7/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
