import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartCelebrityRecognitionRequestSchema,
  StartCelebrityRecognitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartCelebrityRecognitionRouter = t.router({
  postXAmzTargetRekognitionServiceStartCelebrityRecognition: t.procedure
    .input(StartCelebrityRecognitionRequestSchema)
    .output(StartCelebrityRecognitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
