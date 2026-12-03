import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeAccountPoliciesRequestSchema,
  DescribeAccountPoliciesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeAccountPoliciesRouter = t.router({
  postXAmzTargetLogs20140328DescribeAccountPolicies: t.procedure
    .input(DescribeAccountPoliciesRequestSchema)
    .output(DescribeAccountPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
