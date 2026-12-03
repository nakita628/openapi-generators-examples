import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListSecurityPoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListSecurityPoliciesRouter = t.router({
  postXAmzTargetTransferServiceListSecurityPolicies: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListSecurityPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
