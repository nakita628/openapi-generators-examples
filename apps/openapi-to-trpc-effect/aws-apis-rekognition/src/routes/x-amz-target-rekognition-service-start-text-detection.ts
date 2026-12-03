import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartTextDetectionRequestSchema, StartTextDetectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartTextDetectionRouter = t.router({
  postXAmzTargetRekognitionServiceStartTextDetection: t.procedure
    .input(Schema.toStandardSchemaV1(StartTextDetectionRequestSchema))
    .output(Schema.toStandardSchemaV1(StartTextDetectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
