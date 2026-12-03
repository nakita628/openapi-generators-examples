import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartCelebrityRecognitionRequestSchema,
  StartCelebrityRecognitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartCelebrityRecognitionRouter = t.router({
  postXAmzTargetRekognitionServiceStartCelebrityRecognition: t.procedure
    .input(Schema.toStandardSchemaV1(StartCelebrityRecognitionRequestSchema))
    .output(Schema.toStandardSchemaV1(StartCelebrityRecognitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
