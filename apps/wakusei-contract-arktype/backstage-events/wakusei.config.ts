import { defineConfig } from 'wakusei'

export default defineConfig({
  // events 1, official OpenAPI spec:
  // https://github.com/backstage/backstage/blob/4755167125b2bdd584e3e20012162469e64cfbda/plugins/events-backend/src/schema/openapi.yaml
  input: 'https://raw.githubusercontent.com/backstage/backstage/master/plugins/events-backend/src/schema/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
