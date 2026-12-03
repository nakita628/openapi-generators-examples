import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCADeletePolicyRouter = t.router({
  postXAmzTargetACMPrivateCADeletePolicy: t.procedure
    .input(DeletePolicyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
