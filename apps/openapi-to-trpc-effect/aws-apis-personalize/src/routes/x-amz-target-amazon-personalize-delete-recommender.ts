import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRecommenderRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDeleteRecommenderRouter = t.router({
  postXAmzTargetAmazonPersonalizeDeleteRecommender: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRecommenderRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
