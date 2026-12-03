import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreatenewdocumentSchema,
  GetdataentityfieldsSchema,
  GetversionSchema,
  ListdataentitySchema,
  ListversionSchema,
  PutscoresRequestSchema,
  PutversionSchema,
  UsingfiltersSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiDataentities: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ListdataentitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronym: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetdataentityfieldsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
          body: Schema.Struct({}),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesAcronymDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreatenewdocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesAcronymDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
          body: Schema.Struct({}),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{id}}'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsingfiltersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{id}}'))),
          body: Schema.Struct({}),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesAcronymDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{id}}'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesAcronymDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{id}}'))),
          body: Schema.Struct({}),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesAcronymDocumentsIdClusters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{id}}'))),
          body: Schema.Array(Schema.Unknown),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocumentsIdScore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{id}}'))),
          body: Schema.Array(PutscoresRequestSchema).annotate({ description: '' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocumentsIdScoreFieldName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{id}}'))),
          'field-name': Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('{{field-name}}')),
          ),
          key: Schema.String,
          point: Schema.Number.check(Schema.isInt32()),
          until: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesAcronymDocumentsIdScoreFieldName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{id}}'))),
          'field-name': Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('{{field-name}}')),
          ),
          key: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymDocumentsIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{id}}'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ListversionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymDocumentsIdVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{id}}'))),
          versionId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('{{versionId}}')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetversionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocumentsIdVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{id}}'))),
          versionId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('{{versionId}}')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutversionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesAcronymDocumentsIdFieldAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{id}}'))),
          field: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{field}}'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{id}}'))),
          field: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{field}}'))),
          'file-name': Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('{{file-name}}')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymScroll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{acronym}}'))),
          _fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('email,firstName,document')),
          ),
          _where: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('firstName is not null')),
          ),
          _schema: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{schema}}'))),
          _keyword: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('String to search')),
          ),
          _sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('firstName ASC'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
