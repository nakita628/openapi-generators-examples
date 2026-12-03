import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListPoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListPoliciesRouter = t.router({
  postXAmzTargetAWSFMS20180101ListPolicies: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
