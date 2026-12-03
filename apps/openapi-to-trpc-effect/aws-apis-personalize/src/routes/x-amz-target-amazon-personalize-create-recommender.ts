import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateRecommenderRequestSchema, CreateRecommenderResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateRecommenderRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateRecommender: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRecommenderRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRecommenderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
