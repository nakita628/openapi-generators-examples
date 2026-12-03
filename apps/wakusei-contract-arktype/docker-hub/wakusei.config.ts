import { defineConfig } from 'wakusei'

export default defineConfig({
  // Docker HUB API 2-beta, official OpenAPI spec:
  // https://docs.docker.com/reference/api/hub/latest.yaml
  input: 'https://docs.docker.com/reference/api/hub/latest.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
