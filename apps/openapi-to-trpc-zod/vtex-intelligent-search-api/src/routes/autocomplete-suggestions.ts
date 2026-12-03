import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AutocompleteSearchSuggestionsSchema } from '../components'

const t = initTRPC.create()

export const autocompleteSuggestionsRouter = t.router({
  getAutocompleteSuggestions: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        locale: z.string().nullable().exactOptional(),
      }),
    )
    .output(AutocompleteSearchSuggestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
