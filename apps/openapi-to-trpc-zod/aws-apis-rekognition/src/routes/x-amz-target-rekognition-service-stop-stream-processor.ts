import { initTRPC, TRPCError } from '@trpc/server'
import { StopStreamProcessorRequestSchema, StopStreamProcessorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStopStreamProcessorRouter = t.router({
  postXAmzTargetRekognitionServiceStopStreamProcessor: t.procedure
    .input(StopStreamProcessorRequestSchema)
    .output(StopStreamProcessorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
