import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DocumentDownloadResponseSchema, DocumentResponseSchema } from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  getDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Keyword: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
          docType: Schema.optionalKey(Schema.String),
          fromDate: Schema.optionalKey(Schema.String),
          toDate: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ documentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DocumentDownloadResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsDocumentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ documentId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
