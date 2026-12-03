import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeLoadBasedAutoScalingRequestSchema,
  DescribeLoadBasedAutoScalingResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeLoadBasedAutoScalingRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeLoadBasedAutoScaling: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLoadBasedAutoScalingRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLoadBasedAutoScalingResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
