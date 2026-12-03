import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetResourcePoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetResourcePoliciesRouter = t.router({
  postXAmzTargetAWSGlueGetResourcePolicies: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(GetResourcePoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
