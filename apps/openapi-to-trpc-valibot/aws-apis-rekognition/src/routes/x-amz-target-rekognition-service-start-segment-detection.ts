import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartSegmentDetectionRequestSchema,
  StartSegmentDetectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartSegmentDetectionRouter = t.router({
  postXAmzTargetRekognitionServiceStartSegmentDetection: t.procedure
    .input(StartSegmentDetectionRequestSchema)
    .output(StartSegmentDetectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
