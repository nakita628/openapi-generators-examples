import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetResourcePoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetResourcePoliciesRouter = t.router({
  postXAmzTargetAWSGlueGetResourcePolicies: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(GetResourcePoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
