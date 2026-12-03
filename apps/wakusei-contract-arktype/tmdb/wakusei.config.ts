import { defineConfig } from 'wakusei'

// tmdb-api 3, official OpenAPI spec:
// https://developer.themoviedb.org/openapi/tmdb-api.json
export default defineConfig({ input: 'https://developer.themoviedb.org/openapi/tmdb-api.json', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
