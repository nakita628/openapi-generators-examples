import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRecommenderRequestSchema, UpdateRecommenderResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeUpdateRecommenderRouter = t.router({
  postXAmzTargetAmazonPersonalizeUpdateRecommender: t.procedure
    .input(UpdateRecommenderRequestSchema)
    .output(UpdateRecommenderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
