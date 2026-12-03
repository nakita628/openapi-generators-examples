import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdminCreateCorpusRequestSchema,
  AdminCreateCorpusResponseSchema,
  AdminDeleteCorpusRequestSchema,
  AdminDeleteCorpusResponseSchema,
  AdminListCorporaRequestSchema,
  AdminListCorporaResponseSchema,
  AdminResetCorpusRequestSchema,
  AdminResetCorpusResponseSchema,
  GooglerpcStatusSchema,
  ServingBatchQueryRequestSchema,
  ServingBatchQueryResponseSchema,
  ServingResponseSetSchema,
  VectaraDeleteDocumentRequestSchema,
  VectaraDeleteDocumentResponseSchema,
  VectaraIndexDocumentRequestSchema,
  VectaraIndexDocumentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1CreateCorpus: t.procedure
    .input(Schema.toStandardSchemaV1(AdminCreateCorpusRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminCreateCorpusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DeleteCorpus: t.procedure
    .input(Schema.toStandardSchemaV1(AdminDeleteCorpusRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminDeleteCorpusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DeleteDoc: t.procedure
    .input(Schema.toStandardSchemaV1(VectaraDeleteDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(VectaraDeleteDocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Index: t.procedure
    .input(Schema.toStandardSchemaV1(VectaraIndexDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(VectaraIndexDocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ListCorpora: t.procedure
    .input(Schema.toStandardSchemaV1(AdminListCorporaRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminListCorporaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Query: t.procedure
    .input(Schema.toStandardSchemaV1(ServingBatchQueryRequestSchema))
    .output(Schema.toStandardSchemaV1(ServingBatchQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResetCorpus: t.procedure
    .input(Schema.toStandardSchemaV1(AdminResetCorpusRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminResetCorpusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StreamQuery: t.procedure
    .input(Schema.toStandardSchemaV1(ServingBatchQueryRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error: Schema.optionalKey(GooglerpcStatusSchema),
          result: Schema.optionalKey(ServingResponseSetSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Upload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          c: Schema.Number.check(Schema.isInt()),
          o: Schema.Number.check(Schema.isInt()),
          d: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          response: Schema.optionalKey(
            Schema.Struct({
              quotaConsumed: Schema.optionalKey(
                Schema.Struct({
                  numChars: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The number of characters Vectara indexed from the file uploaded.',
                    }),
                  ),
                  numMetadataChars: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The number of metadata characters Vectara indexed from the file uploaded.',
                    }),
                  ),
                }),
              ),
              status: Schema.optionalKey(Schema.Struct({})),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
