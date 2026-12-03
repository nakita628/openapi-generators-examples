import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteProjectPolicyRequestSchema, DeleteProjectPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDeleteProjectPolicyRouter = t.router({
  postXAmzTargetRekognitionServiceDeleteProjectPolicy: t.procedure
    .input(DeleteProjectPolicyRequestSchema)
    .output(DeleteProjectPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
