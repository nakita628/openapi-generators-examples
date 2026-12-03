import { initTRPC, TRPCError } from '@trpc/server'
import { DetectTextRequestSchema, DetectTextResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDetectTextRouter = t.router({
  postXAmzTargetRekognitionServiceDetectText: t.procedure
    .input(DetectTextRequestSchema)
    .output(DetectTextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
