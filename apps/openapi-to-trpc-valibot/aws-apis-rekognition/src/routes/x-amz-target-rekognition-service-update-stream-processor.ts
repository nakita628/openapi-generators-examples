import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateStreamProcessorRequestSchema,
  UpdateStreamProcessorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceUpdateStreamProcessorRouter = t.router({
  postXAmzTargetRekognitionServiceUpdateStreamProcessor: t.procedure
    .input(UpdateStreamProcessorRequestSchema)
    .output(UpdateStreamProcessorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
