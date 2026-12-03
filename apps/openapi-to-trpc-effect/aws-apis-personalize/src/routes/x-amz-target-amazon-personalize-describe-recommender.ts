import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeRecommenderRequestSchema, DescribeRecommenderResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeRecommenderRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeRecommender: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeRecommenderRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeRecommenderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
