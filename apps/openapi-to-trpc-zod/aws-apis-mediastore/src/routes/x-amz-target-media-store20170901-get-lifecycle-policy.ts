import { initTRPC, TRPCError } from '@trpc/server'
import { GetLifecyclePolicyInputSchema, GetLifecyclePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901GetLifecyclePolicyRouter = t.router({
  postXAmzTargetMediaStore20170901GetLifecyclePolicy: t.procedure
    .input(GetLifecyclePolicyInputSchema)
    .output(GetLifecyclePolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
