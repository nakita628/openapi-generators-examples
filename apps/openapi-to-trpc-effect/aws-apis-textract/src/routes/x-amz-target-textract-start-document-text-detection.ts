import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartDocumentTextDetectionRequestSchema,
  StartDocumentTextDetectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractStartDocumentTextDetectionRouter = t.router({
  postXAmzTargetTextractStartDocumentTextDetection: t.procedure
    .input(Schema.toStandardSchemaV1(StartDocumentTextDetectionRequestSchema))
    .output(Schema.toStandardSchemaV1(StartDocumentTextDetectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
