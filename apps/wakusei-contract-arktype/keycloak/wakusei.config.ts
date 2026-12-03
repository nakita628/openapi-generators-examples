import { defineConfig } from 'wakusei'

// Keycloak Admin REST API 1.0, official OpenAPI spec:
// https://www.keycloak.org/docs-api/latest/rest-api/openapi.yaml
export default defineConfig({ input: 'https://www.keycloak.org/docs-api/latest/rest-api/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
