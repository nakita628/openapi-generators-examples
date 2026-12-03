import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartLabelDetectionRequestSchema, StartLabelDetectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartLabelDetectionRouter = t.router({
  postXAmzTargetRekognitionServiceStartLabelDetection: t.procedure
    .input(Schema.toStandardSchemaV1(StartLabelDetectionRequestSchema))
    .output(Schema.toStandardSchemaV1(StartLabelDetectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
