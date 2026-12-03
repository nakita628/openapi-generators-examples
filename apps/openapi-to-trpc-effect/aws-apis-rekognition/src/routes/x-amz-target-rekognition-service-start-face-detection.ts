import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartFaceDetectionRequestSchema, StartFaceDetectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartFaceDetectionRouter = t.router({
  postXAmzTargetRekognitionServiceStartFaceDetection: t.procedure
    .input(Schema.toStandardSchemaV1(StartFaceDetectionRequestSchema))
    .output(Schema.toStandardSchemaV1(StartFaceDetectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
