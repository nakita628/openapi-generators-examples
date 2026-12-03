import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DocumentFieldDetectionRequestSchema,
  DocumentFieldDetectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const documentRouter = t.router({
  postDocumentDetectFields: t.procedure
    .input(Schema.toStandardSchemaV1(DocumentFieldDetectionRequestSchema))
    .output(Schema.toStandardSchemaV1(DocumentFieldDetectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
