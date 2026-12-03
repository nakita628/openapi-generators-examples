import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopRecommenderRequestSchema, StopRecommenderResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeStopRecommenderRouter = t.router({
  postXAmzTargetAmazonPersonalizeStopRecommender: t.procedure
    .input(Schema.toStandardSchemaV1(StopRecommenderRequestSchema))
    .output(Schema.toStandardSchemaV1(StopRecommenderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
