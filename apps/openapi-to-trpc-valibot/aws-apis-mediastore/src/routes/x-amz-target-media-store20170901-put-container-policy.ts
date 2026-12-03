import { initTRPC, TRPCError } from '@trpc/server'
import { PutContainerPolicyInputSchema, PutContainerPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901PutContainerPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901PutContainerPolicy: t.procedure
    .input(PutContainerPolicyInputSchema)
    .output(PutContainerPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
