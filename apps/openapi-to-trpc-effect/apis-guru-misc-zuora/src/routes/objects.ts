import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CustomObjectBulkJobErrorResponseCollectionSchema,
  CustomObjectBulkJobRequestSchema,
  CustomObjectBulkJobResponseCollectionSchema,
  CustomObjectBulkJobResponseSchema,
  CustomObjectDefinitionSchema,
  CustomObjectRecordBatchActionSchema,
  CustomObjectRecordWithAllFieldsSchema,
  CustomObjectRecordWithOnlyCustomFieldsSchema,
  CustomObjectRecordsBatchUpdatePartialSuccessResponseSchema,
  GETAllCustomObjectDefinitionsInNamespaceResponseSchema,
  MigrationUpdateCustomObjectDefinitionsRequestSchema,
  MigrationUpdateCustomObjectDefinitionsResponseSchema,
  PostCustomObjectDefinitionsRequestSchema,
  PostCustomObjectRecordsResponseSchema,
  QueryCustomObjectRecordsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const objectsRouter = t.router({
  postObjectsBatchDefaultObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ object: Schema.String, action: CustomObjectRecordBatchActionSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordsBatchUpdatePartialSuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsDefinitionsDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ select: Schema.optionalKey(Schema.Literal('type')) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GETAllCustomObjectDefinitionsInNamespaceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsDefinitionsDefault: t.procedure
    .input(Schema.toStandardSchemaV1(PostCustomObjectDefinitionsRequestSchema))
    .output(Schema.toStandardSchemaV1(GETAllCustomObjectDefinitionsInNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsDefinitionsDefaultObject: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ object: Schema.String })))
    .output(Schema.toStandardSchemaV1(CustomObjectDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteObjectsDefinitionsDefaultObject: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ object: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'The URI of the deleted custom object definition',
          jsonSchemaExamples: ['/objects/definitions/default/test_custom_object'],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectBulkJobResponseCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsJobs: t.procedure
    .input(Schema.toStandardSchemaV1(CustomObjectBulkJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CustomObjectBulkJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsJobsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(CustomObjectBulkJobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsJobsIdErrors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(CustomObjectBulkJobErrorResponseCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsJobsIdFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsMigrations: t.procedure
    .input(Schema.toStandardSchemaV1(MigrationUpdateCustomObjectDefinitionsRequestSchema))
    .output(Schema.toStandardSchemaV1(MigrationUpdateCustomObjectDefinitionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsRecordsDefaultObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object: Schema.String,
          q: Schema.optionalKey(Schema.String),
          ids: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueryCustomObjectRecordsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsRecordsDefaultObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object: Schema.String,
          allowPartialSuccess: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Indicates whether the records that pass the schema validation should be created when not all records in the request pass the schema validation.',
            jsonSchemaExamples: [true],
          }),
          records: Schema.Array(CustomObjectRecordWithOnlyCustomFieldsSchema).annotate({
            description: 'A list of custom object records to be created',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostCustomObjectRecordsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsRecordsDefaultObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ object: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordWithAllFieldsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putObjectsRecordsDefaultObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          body: CustomObjectRecordWithOnlyCustomFieldsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordWithAllFieldsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteObjectsRecordsDefaultObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ object: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'The URI of the deleted custom object record.',
          jsonSchemaExamples: [
            '/objects/records/default/test_custom_object/3a437f0b-fa7a-45bf-a9a5-2187a5a13ec0',
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchObjectsRecordsDefaultObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          body: CustomObjectRecordWithOnlyCustomFieldsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordWithAllFieldsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
