import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDocumentTextDetectionRequestSchema,
  GetDocumentTextDetectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractGetDocumentTextDetectionRouter = t.router({
  postXAmzTargetTextractGetDocumentTextDetection: t.procedure
    .input(Schema.toStandardSchemaV1(GetDocumentTextDetectionRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDocumentTextDetectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
