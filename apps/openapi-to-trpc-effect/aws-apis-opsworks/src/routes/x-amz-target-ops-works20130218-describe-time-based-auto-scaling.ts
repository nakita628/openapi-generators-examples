import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeTimeBasedAutoScalingRequestSchema,
  DescribeTimeBasedAutoScalingResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeTimeBasedAutoScalingRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeTimeBasedAutoScaling: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTimeBasedAutoScalingRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTimeBasedAutoScalingResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
