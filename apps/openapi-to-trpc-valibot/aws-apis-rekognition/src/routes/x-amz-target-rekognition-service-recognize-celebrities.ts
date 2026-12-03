import { initTRPC, TRPCError } from '@trpc/server'
import {
  RecognizeCelebritiesRequestSchema,
  RecognizeCelebritiesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceRecognizeCelebritiesRouter = t.router({
  postXAmzTargetRekognitionServiceRecognizeCelebrities: t.procedure
    .input(RecognizeCelebritiesRequestSchema)
    .output(RecognizeCelebritiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
