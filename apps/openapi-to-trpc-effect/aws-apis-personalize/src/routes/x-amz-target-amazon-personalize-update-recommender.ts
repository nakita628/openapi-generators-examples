import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRecommenderRequestSchema, UpdateRecommenderResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeUpdateRecommenderRouter = t.router({
  postXAmzTargetAmazonPersonalizeUpdateRecommender: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRecommenderRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRecommenderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
