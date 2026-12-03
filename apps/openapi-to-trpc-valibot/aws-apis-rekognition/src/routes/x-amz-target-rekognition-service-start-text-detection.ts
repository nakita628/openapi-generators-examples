import { initTRPC, TRPCError } from '@trpc/server'
import { StartTextDetectionRequestSchema, StartTextDetectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartTextDetectionRouter = t.router({
  postXAmzTargetRekognitionServiceStartTextDetection: t.procedure
    .input(StartTextDetectionRequestSchema)
    .output(StartTextDetectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
