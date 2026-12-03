import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteStreamProcessorRequestSchema,
  DeleteStreamProcessorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDeleteStreamProcessorRouter = t.router({
  postXAmzTargetRekognitionServiceDeleteStreamProcessor: t.procedure
    .input(DeleteStreamProcessorRequestSchema)
    .output(DeleteStreamProcessorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
