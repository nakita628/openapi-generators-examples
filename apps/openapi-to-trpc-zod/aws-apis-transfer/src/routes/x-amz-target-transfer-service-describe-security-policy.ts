import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeSecurityPolicyRequestSchema,
  DescribeSecurityPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeSecurityPolicyRouter = t.router({
  postXAmzTargetTransferServiceDescribeSecurityPolicy: t.procedure
    .input(DescribeSecurityPolicyRequestSchema)
    .output(DescribeSecurityPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
