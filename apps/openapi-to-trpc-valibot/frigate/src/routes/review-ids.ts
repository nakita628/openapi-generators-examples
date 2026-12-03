import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ReviewSegmentResponseSchema } from '../components'

const t = initTRPC.create()

export const reviewIdsRouter = t.router({
  getReviewIds: t.procedure
    .input(v.object({ ids: v.string() }))
    .output(v.array(ReviewSegmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
