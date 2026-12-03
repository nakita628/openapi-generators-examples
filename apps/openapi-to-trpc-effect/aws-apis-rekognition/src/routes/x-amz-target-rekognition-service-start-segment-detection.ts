import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartSegmentDetectionRequestSchema,
  StartSegmentDetectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartSegmentDetectionRouter = t.router({
  postXAmzTargetRekognitionServiceStartSegmentDetection: t.procedure
    .input(Schema.toStandardSchemaV1(StartSegmentDetectionRequestSchema))
    .output(Schema.toStandardSchemaV1(StartSegmentDetectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
