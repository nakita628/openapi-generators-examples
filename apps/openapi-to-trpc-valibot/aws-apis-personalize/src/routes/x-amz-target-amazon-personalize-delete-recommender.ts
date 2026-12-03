import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRecommenderRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDeleteRecommenderRouter = t.router({
  postXAmzTargetAmazonPersonalizeDeleteRecommender: t.procedure
    .input(DeleteRecommenderRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
