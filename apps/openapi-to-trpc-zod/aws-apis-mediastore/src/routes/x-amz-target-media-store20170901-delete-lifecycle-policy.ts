import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteLifecyclePolicyInputSchema, DeleteLifecyclePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901DeleteLifecyclePolicyRouter = t.router({
  postXAmzTargetMediaStore20170901DeleteLifecyclePolicy: t.procedure
    .input(DeleteLifecyclePolicyInputSchema)
    .output(DeleteLifecyclePolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
