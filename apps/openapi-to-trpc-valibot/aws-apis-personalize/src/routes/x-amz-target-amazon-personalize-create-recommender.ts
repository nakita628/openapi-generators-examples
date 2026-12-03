import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRecommenderRequestSchema, CreateRecommenderResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateRecommenderRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateRecommender: t.procedure
    .input(CreateRecommenderRequestSchema)
    .output(CreateRecommenderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
