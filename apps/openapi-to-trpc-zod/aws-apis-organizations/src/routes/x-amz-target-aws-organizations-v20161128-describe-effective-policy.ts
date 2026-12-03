import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeEffectivePolicyRequestSchema,
  DescribeEffectivePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicy: t.procedure
    .input(DescribeEffectivePolicyRequestSchema)
    .output(DescribeEffectivePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
