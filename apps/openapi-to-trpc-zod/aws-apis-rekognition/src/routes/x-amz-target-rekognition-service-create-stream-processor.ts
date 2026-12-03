import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateStreamProcessorRequestSchema,
  CreateStreamProcessorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceCreateStreamProcessorRouter = t.router({
  postXAmzTargetRekognitionServiceCreateStreamProcessor: t.procedure
    .input(CreateStreamProcessorRequestSchema)
    .output(CreateStreamProcessorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
