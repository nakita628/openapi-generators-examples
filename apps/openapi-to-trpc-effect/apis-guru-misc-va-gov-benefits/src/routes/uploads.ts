import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DocumentUploadPathSchema,
  DocumentUploadStatusGuidListSchema,
  DocumentUploadStatusReportSchema,
  DocumentUploadStatusSchema,
} from '../components'

const t = initTRPC.create()

export const uploadsRouter = t.router({
  postUploads: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: DocumentUploadPathSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsReport: t.procedure
    .input(Schema.toStandardSchemaV1(DocumentUploadStatusGuidListSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: DocumentUploadStatusReportSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsValidateDocument: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              attributes: Schema.optionalKey(
                Schema.Struct({
                  status: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['valid'] }),
                  ),
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'schema type',
                  jsonSchemaExamples: ['documentValidation'],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUploadsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: DocumentUploadStatusSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUploadsIdDownload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
