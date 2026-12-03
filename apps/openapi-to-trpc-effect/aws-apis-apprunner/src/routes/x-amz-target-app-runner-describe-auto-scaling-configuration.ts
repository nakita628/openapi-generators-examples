import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAutoScalingConfigurationRequestSchema,
  DescribeAutoScalingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDescribeAutoScalingConfigurationRouter = t.router({
  postXAmzTargetAppRunnerDescribeAutoScalingConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAutoScalingConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAutoScalingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
