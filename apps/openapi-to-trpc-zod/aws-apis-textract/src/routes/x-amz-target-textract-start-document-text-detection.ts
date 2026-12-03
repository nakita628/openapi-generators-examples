import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartDocumentTextDetectionRequestSchema,
  StartDocumentTextDetectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractStartDocumentTextDetectionRouter = t.router({
  postXAmzTargetTextractStartDocumentTextDetection: t.procedure
    .input(StartDocumentTextDetectionRequestSchema)
    .output(StartDocumentTextDetectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
