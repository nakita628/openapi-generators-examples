import { defineConfig } from 'wakusei'

// Docker HUB API 2-beta, official OpenAPI spec:
// https://docs.docker.com/reference/api/hub/latest.yaml
export default defineConfig({ input: 'https://docs.docker.com/reference/api/hub/latest.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
