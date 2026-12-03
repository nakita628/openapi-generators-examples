import { initTRPC, TRPCError } from '@trpc/server'
import { PutProjectPolicyRequestSchema, PutProjectPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServicePutProjectPolicyRouter = t.router({
  postXAmzTargetRekognitionServicePutProjectPolicy: t.procedure
    .input(PutProjectPolicyRequestSchema)
    .output(PutProjectPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
