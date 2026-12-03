import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ object: z.string(), action: CustomObjectRecordBatchActionSchema }))
    .output(CustomObjectRecordsBatchUpdatePartialSuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsDefinitionsDefault: t.procedure
    .input(z.object({ select: z.literal('type').exactOptional() }))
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
    .input(z.object({ object: z.string() }))
    .output(CustomObjectDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteObjectsDefinitionsDefaultObject: t.procedure
    .input(z.object({ object: z.string() }))
    .output(
      z
        .url()
        .meta({
          description: 'The URI of the deleted custom object definition',
          examples: ['/objects/definitions/default/test_custom_object'],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsJobs: t.procedure
    .input(z.object({ pageSize: z.int().exactOptional(), cursor: z.string().exactOptional() }))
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
    .input(z.object({ id: z.uuid() }))
    .output(CustomObjectBulkJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsJobsIdErrors: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(CustomObjectBulkJobErrorResponseCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsJobsIdFiles: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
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
      z.object({
        object: z.string(),
        q: z.string().exactOptional(),
        ids: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(QueryCustomObjectRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsRecordsDefaultObject: t.procedure
    .input(
      z.object({
        object: z.string(),
        allowPartialSuccess: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Indicates whether the records that pass the schema validation should be created when not all records in the request pass the schema validation.',
            examples: [true],
          })
          .exactOptional(),
        records: z
          .array(CustomObjectRecordWithOnlyCustomFieldsSchema)
          .meta({ description: 'A list of custom object records to be created' }),
      }),
    )
    .output(PostCustomObjectRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsRecordsDefaultObjectId: t.procedure
    .input(z.object({ object: z.string(), id: z.uuid() }))
    .output(CustomObjectRecordWithAllFieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putObjectsRecordsDefaultObjectId: t.procedure
    .input(
      z.object({
        object: z.string(),
        id: z.uuid(),
        body: CustomObjectRecordWithOnlyCustomFieldsSchema,
      }),
    )
    .output(CustomObjectRecordWithAllFieldsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteObjectsRecordsDefaultObjectId: t.procedure
    .input(z.object({ object: z.string(), id: z.uuid() }))
    .output(
      z
        .url()
        .meta({
          description: 'The URI of the deleted custom object record.',
          examples: [
            '/objects/records/default/test_custom_object/3a437f0b-fa7a-45bf-a9a5-2187a5a13ec0',
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchObjectsRecordsDefaultObjectId: t.procedure
    .input(
      z.object({
        object: z.string(),
        id: z.uuid(),
        body: CustomObjectRecordWithOnlyCustomFieldsSchema,
      }),
    )
    .output(CustomObjectRecordWithAllFieldsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
