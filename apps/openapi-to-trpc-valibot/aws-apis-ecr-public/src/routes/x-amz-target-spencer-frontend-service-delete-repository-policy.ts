import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteRepositoryPolicyRequestSchema,
  DeleteRepositoryPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceDeleteRepositoryPolicyRouter = t.router({
  postXAmzTargetSpencerFrontendServiceDeleteRepositoryPolicy: t.procedure
    .input(DeleteRepositoryPolicyRequestSchema)
    .output(DeleteRepositoryPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
