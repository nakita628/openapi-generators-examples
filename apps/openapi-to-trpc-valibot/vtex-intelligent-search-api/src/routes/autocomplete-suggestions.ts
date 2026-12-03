import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AutocompleteSearchSuggestionsSchema } from '../components'

const t = initTRPC.create()

export const autocompleteSuggestionsRouter = t.router({
  getAutocompleteSuggestions: t.procedure
    .input(v.partial(v.object({ query: v.string(), locale: v.nullable(v.string()) })))
    .output(AutocompleteSearchSuggestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
