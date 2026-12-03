import { initTRPC, TRPCError } from '@trpc/server'
import { GetRepositoryPolicyRequestSchema, GetRepositoryPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceGetRepositoryPolicyRouter = t.router({
  postXAmzTargetSpencerFrontendServiceGetRepositoryPolicy: t.procedure
    .input(GetRepositoryPolicyRequestSchema)
    .output(GetRepositoryPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
