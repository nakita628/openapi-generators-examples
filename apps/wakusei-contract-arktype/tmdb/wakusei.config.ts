import { defineConfig } from 'wakusei'

export default defineConfig({
  // tmdb-api 3, official OpenAPI spec:
  // https://developer.themoviedb.org/openapi/tmdb-api.json
  input: 'https://developer.themoviedb.org/openapi/tmdb-api.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
