import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchSuggestionsSchema } from '../components'

const t = initTRPC.create()

export const searchSuggestionsRouter = t.router({
  getSearchSuggestions: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        locale: z.string().nullable().exactOptional(),
      }),
    )
    .output(SearchSuggestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
