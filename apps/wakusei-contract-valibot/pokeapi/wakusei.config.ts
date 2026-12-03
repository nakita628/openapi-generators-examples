import { defineConfig } from 'wakusei'

// PokéAPI 2.10.0, official OpenAPI spec:
// https://github.com/PokeAPI/pokeapi/blob/de6760be38b60a3024f1d9054330ff265f0dc619/openapi.yml
export default defineConfig({ input: 'https://raw.githubusercontent.com/PokeAPI/pokeapi/master/openapi.yml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
