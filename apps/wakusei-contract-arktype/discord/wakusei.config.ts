import { defineConfig } from 'wakusei'

export default defineConfig({
  // Discord HTTP API (Preview) 10, official OpenAPI spec:
  // https://github.com/discord/discord-api-spec/blob/654230017d4f5ee3e6a59a769ffc40cf61001e3f/specs/openapi.json
  input: 'https://raw.githubusercontent.com/discord/discord-api-spec/main/specs/openapi.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
