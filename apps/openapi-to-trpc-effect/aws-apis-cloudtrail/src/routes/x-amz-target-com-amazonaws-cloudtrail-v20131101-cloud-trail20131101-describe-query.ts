import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeQueryRequestSchema, DescribeQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeQueryRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeQuery: t.procedure
      .input(Schema.toStandardSchemaV1(DescribeQueryRequestSchema))
      .output(Schema.toStandardSchemaV1(DescribeQueryResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
