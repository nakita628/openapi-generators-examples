import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const openaiRouter = t.router({
  getOpenaiDetails: t.procedure
    .input(v.object({ ids: v.string() }))
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpenaiSearch: t.procedure
    .input(
      v.partial(
        v.object({
          query: v.string(),
          price_min: v.number(),
          price_max: v.number(),
          similar_to_id: v.string(),
          num_results: v.string(),
        }),
      ),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
