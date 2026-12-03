import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ object: v.string(), action: CustomObjectRecordBatchActionSchema }))
    .output(CustomObjectRecordsBatchUpdatePartialSuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsDefinitionsDefault: t.procedure
    .input(v.partial(v.object({ select: v.literal('type') })))
    .output(GETAllCustomObjectDefinitionsInNamespaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsDefinitionsDefault: t.procedure
    .input(PostCustomObjectDefinitionsRequestSchema)
    .output(GETAllCustomObjectDefinitionsInNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsDefinitionsDefaultObject: t.procedure
    .input(v.object({ object: v.string() }))
    .output(CustomObjectDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteObjectsDefinitionsDefaultObject: t.procedure
    .input(v.object({ object: v.string() }))
    .output(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URI of the deleted custom object definition'),
        v.metadata({ examples: ['/objects/definitions/default/test_custom_object'] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsJobs: t.procedure
    .input(v.partial(v.object({ pageSize: v.pipe(v.number(), v.integer()), cursor: v.string() })))
    .output(CustomObjectBulkJobResponseCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsJobs: t.procedure
    .input(CustomObjectBulkJobRequestSchema)
    .output(CustomObjectBulkJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsJobsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CustomObjectBulkJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsJobsIdErrors: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CustomObjectBulkJobErrorResponseCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsJobsIdFiles: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsMigrations: t.procedure
    .input(MigrationUpdateCustomObjectDefinitionsRequestSchema)
    .output(MigrationUpdateCustomObjectDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsRecordsDefaultObject: t.procedure
    .input(
      v.object({
        object: v.string(),
        q: v.optional(v.string()),
        ids: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        cursor: v.optional(v.string()),
      }),
    )
    .output(QueryCustomObjectRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsRecordsDefaultObject: t.procedure
    .input(
      v.object({
        object: v.string(),
        allowPartialSuccess: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Indicates whether the records that pass the schema validation should be created when not all records in the request pass the schema validation.',
          ),
          v.metadata({ examples: [true] }),
        ),
        records: v.pipe(
          v.array(CustomObjectRecordWithOnlyCustomFieldsSchema),
          v.description('A list of custom object records to be created'),
        ),
      }),
    )
    .output(PostCustomObjectRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsRecordsDefaultObjectId: t.procedure
    .input(
      v.object({
        object: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CustomObjectRecordWithAllFieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putObjectsRecordsDefaultObjectId: t.procedure
    .input(
      v.object({
        object: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: CustomObjectRecordWithOnlyCustomFieldsSchema,
      }),
    )
    .output(CustomObjectRecordWithAllFieldsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteObjectsRecordsDefaultObjectId: t.procedure
    .input(
      v.object({
        object: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URI of the deleted custom object record.'),
        v.metadata({
          examples: [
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
      v.object({
        object: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: CustomObjectRecordWithOnlyCustomFieldsSchema,
      }),
    )
    .output(CustomObjectRecordWithAllFieldsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
