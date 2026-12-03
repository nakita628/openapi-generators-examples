import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RecognizeCelebritiesRequestSchema,
  RecognizeCelebritiesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceRecognizeCelebritiesRouter = t.router({
  postXAmzTargetRekognitionServiceRecognizeCelebrities: t.procedure
    .input(Schema.toStandardSchemaV1(RecognizeCelebritiesRequestSchema))
    .output(Schema.toStandardSchemaV1(RecognizeCelebritiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
