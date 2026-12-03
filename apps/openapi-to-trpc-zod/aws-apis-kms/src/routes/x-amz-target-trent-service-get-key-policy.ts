import { initTRPC, TRPCError } from '@trpc/server'
import { GetKeyPolicyRequestSchema, GetKeyPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGetKeyPolicyRouter = t.router({
  postXAmzTargetTrentServiceGetKeyPolicy: t.procedure
    .input(GetKeyPolicyRequestSchema)
    .output(GetKeyPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
