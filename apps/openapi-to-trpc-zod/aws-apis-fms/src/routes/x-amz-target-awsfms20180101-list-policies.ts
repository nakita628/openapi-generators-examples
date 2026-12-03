import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListPoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListPoliciesRouter = t.router({
  postXAmzTargetAWSFMS20180101ListPolicies: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
