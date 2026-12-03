import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartStreamProcessorRequestSchema,
  StartStreamProcessorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartStreamProcessorRouter = t.router({
  postXAmzTargetRekognitionServiceStartStreamProcessor: t.procedure
    .input(StartStreamProcessorRequestSchema)
    .output(StartStreamProcessorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
