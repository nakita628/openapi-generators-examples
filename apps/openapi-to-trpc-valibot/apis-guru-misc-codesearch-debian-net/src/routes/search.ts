import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchResultSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      v.object({
        query: v.string(),
        match_mode: v.optional(v.picklist(['literal', 'regexp']), 'regexp'),
      }),
    )
    .output(v.array(SearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
