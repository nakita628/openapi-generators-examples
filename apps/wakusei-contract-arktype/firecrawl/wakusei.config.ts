import { defineConfig } from 'wakusei'

// Firecrawl API v2, official OpenAPI spec:
// https://github.com/firecrawl/firecrawl/blob/6e271214211ef7a9f248f64326ee169475955d79/apps/elixir-sdk/openapi.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/firecrawl/firecrawl/main/apps/elixir-sdk/openapi.json', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
