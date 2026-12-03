import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartRecommenderRequestSchema, StartRecommenderResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeStartRecommenderRouter = t.router({
  postXAmzTargetAmazonPersonalizeStartRecommender: t.procedure
    .input(Schema.toStandardSchemaV1(StartRecommenderRequestSchema))
    .output(Schema.toStandardSchemaV1(StartRecommenderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
