import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const openaiRouter = t.router({
  getOpenaiDetails: t.procedure
    .input(z.object({ ids: z.string() }))
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpenaiSearch: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        price_min: z.number().exactOptional(),
        price_max: z.number().exactOptional(),
        similar_to_id: z.string().exactOptional(),
        num_results: z.string().exactOptional(),
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
