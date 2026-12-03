import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchSuggestionsSchema } from '../components'

const t = initTRPC.create()

export const searchSuggestionsRouter = t.router({
  getSearchSuggestions: t.procedure
    .input(v.partial(v.object({ query: v.string(), locale: v.nullable(v.string()) })))
    .output(SearchSuggestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
