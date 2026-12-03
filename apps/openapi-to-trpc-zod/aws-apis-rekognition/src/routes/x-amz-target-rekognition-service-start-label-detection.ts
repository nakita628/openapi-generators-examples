import { initTRPC, TRPCError } from '@trpc/server'
import { StartLabelDetectionRequestSchema, StartLabelDetectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartLabelDetectionRouter = t.router({
  postXAmzTargetRekognitionServiceStartLabelDetection: t.procedure
    .input(StartLabelDetectionRequestSchema)
    .output(StartLabelDetectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
