import { initTRPC, TRPCError } from '@trpc/server'
import { GetResourcePolicyRequestSchema, GetResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerGetResourcePolicyRouter = t.router({
  postXAmzTargetSecretsmanagerGetResourcePolicy: t.procedure
    .input(GetResourcePolicyRequestSchema)
    .output(GetResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
