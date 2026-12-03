import { initTRPC } from '@trpc/server'
import { autocompleteSuggestionsRouter } from './autocomplete-suggestions'
import { bannersRouter } from './banners'
import { correctionSearchRouter } from './correction-search'
import { facetsRouter } from './facets'
import { productSearchRouter } from './product-search'
import { searchSuggestionsRouter } from './search-suggestions'
import { topSearchesRouter } from './top-searches'

const t = initTRPC.create()

export const appRouter = t.router({
  autocompleteSuggestions: autocompleteSuggestionsRouter,
  banners: bannersRouter,
  correctionSearch: correctionSearchRouter,
  facets: facetsRouter,
  productSearch: productSearchRouter,
  searchSuggestions: searchSuggestionsRouter,
  topSearches: topSearchesRouter,
})
