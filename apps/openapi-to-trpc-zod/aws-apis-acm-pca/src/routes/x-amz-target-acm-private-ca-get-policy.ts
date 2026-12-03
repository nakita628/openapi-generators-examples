import { initTRPC, TRPCError } from '@trpc/server'
import { GetPolicyRequestSchema, GetPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAGetPolicyRouter = t.router({
  postXAmzTargetACMPrivateCAGetPolicy: t.procedure
    .input(GetPolicyRequestSchema)
    .output(GetPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
