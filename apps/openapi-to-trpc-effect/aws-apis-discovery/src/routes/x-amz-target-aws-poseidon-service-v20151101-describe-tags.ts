import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeTagsRequestSchema, DescribeTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DescribeTagsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DescribeTags: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTagsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTagsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
