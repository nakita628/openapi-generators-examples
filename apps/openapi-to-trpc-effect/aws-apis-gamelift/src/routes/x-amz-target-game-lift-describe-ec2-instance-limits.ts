import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEC2InstanceLimitsInputSchema,
  DescribeEC2InstanceLimitsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeEC2InstanceLimitsRouter = t.router({
  postXAmzTargetGameLiftDescribeEC2InstanceLimits: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEC2InstanceLimitsInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeEC2InstanceLimitsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
