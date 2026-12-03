import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeImageReplicationStatusRequestSchema,
  DescribeImageReplicationStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatusRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatus: t.procedure
      .input(Schema.toStandardSchemaV1(DescribeImageReplicationStatusRequestSchema))
      .output(Schema.toStandardSchemaV1(DescribeImageReplicationStatusResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
