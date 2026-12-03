import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeResourcePolicyRequestSchema,
  DescribeResourcePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeResourcePolicyRouter = t.router({
  postXAmzTargetComprehend20171127DescribeResourcePolicy: t.procedure
    .input(DescribeResourcePolicyRequestSchema)
    .output(DescribeResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
