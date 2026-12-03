import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDocumentTextDetectionRequestSchema,
  GetDocumentTextDetectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractGetDocumentTextDetectionRouter = t.router({
  postXAmzTargetTextractGetDocumentTextDetection: t.procedure
    .input(GetDocumentTextDetectionRequestSchema)
    .output(GetDocumentTextDetectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
