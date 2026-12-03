import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReviewSegmentResponseSchema } from '../components'

const t = initTRPC.create()

export const reviewIdsRouter = t.router({
  getReviewIds: t.procedure
    .input(z.object({ ids: z.string() }))
    .output(z.array(ReviewSegmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
