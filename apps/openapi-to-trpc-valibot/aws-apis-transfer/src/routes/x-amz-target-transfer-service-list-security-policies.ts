import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListSecurityPoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListSecurityPoliciesRouter = t.router({
  postXAmzTargetTransferServiceListSecurityPolicies: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListSecurityPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
