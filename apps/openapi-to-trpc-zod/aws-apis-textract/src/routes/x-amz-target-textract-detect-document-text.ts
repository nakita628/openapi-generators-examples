import { initTRPC, TRPCError } from '@trpc/server'
import { DetectDocumentTextRequestSchema, DetectDocumentTextResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractDetectDocumentTextRouter = t.router({
  postXAmzTargetTextractDetectDocumentText: t.procedure
    .input(DetectDocumentTextRequestSchema)
    .output(DetectDocumentTextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
