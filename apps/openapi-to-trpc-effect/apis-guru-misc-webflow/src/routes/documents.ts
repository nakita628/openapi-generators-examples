import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DocumentSchema,
  DocumentsSchema,
  EmptySchema,
  GroundTruthListSchema,
  PostDocumentsSchema,
} from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  getDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasetId: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          documentId: Schema.optionalKey(Schema.String),
          consentId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocuments: t.procedure
    .input(Schema.toStandardSchemaV1(PostDocumentsSchema))
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consentId: Schema.optionalKey(Schema.String),
          datasetId: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDocuments: t.procedure
    .input(Schema.toStandardSchemaV1(EmptySchema))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ documentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsDocumentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ documentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ documentId: Schema.String, body: EmptySchema })),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String,
          datasetId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^las:dataset:[a-f0-9]{32}$/)),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          groundTruth: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    label: Schema.String.check(
                      Schema.isPattern(/^[0-9A-Za-z-_]+$/),
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 36, {
                        expected: 'a string of at most 36 characters',
                      }),
                    ),
                    value: Schema.Union([
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 0, {
                            expected: 'a string of at least 0 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 512, {
                            expected: 'a string of at most 512 characters',
                          }),
                        ),
                      ),
                      Schema.NullOr(Schema.Boolean),
                      Schema.NullOr(Schema.Number),
                      Schema.NullOr(GroundTruthListSchema),
                    ]),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['label', 'value'].includes(key)),
                  ),
                ),
              ),
            ),
          ),
          metadata: Schema.optionalKey(Schema.Struct({})),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          retentionInDays: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
