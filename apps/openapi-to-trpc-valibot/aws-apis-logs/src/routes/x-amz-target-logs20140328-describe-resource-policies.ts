import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeResourcePoliciesRequestSchema,
  DescribeResourcePoliciesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeResourcePoliciesRouter = t.router({
  postXAmzTargetLogs20140328DescribeResourcePolicies: t.procedure
    .input(DescribeResourcePoliciesRequestSchema)
    .output(DescribeResourcePoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
