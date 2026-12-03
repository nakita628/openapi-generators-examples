import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssociationSpecSchema,
  BatchResponsePublicDefaultAssociationSchema,
  BatchResponseSimplePublicObjectSchema,
  BatchResponseSimplePublicUpsertObjectSchema,
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  CollectionResponseWithTotalSimplePublicObjectSchema,
  FilterGroupSchema,
  LabelsBetweenObjectPairSchema,
  PublicAssociationsForObjectSchema,
  SimplePublicObjectBatchInputForCreateSchema,
  SimplePublicObjectBatchInputSchema,
  SimplePublicObjectBatchInputUpsertSchema,
  SimplePublicObjectIdSchema,
  SimplePublicObjectSchema,
  SimplePublicObjectWithAssociationsSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId:
    t.procedure
      .input(
        z.object({
          fromObjectId: z.string().meta({ examples: [null] }),
          fromObjectType: z.string().meta({ examples: [null] }),
          toObjectId: z.string().meta({ examples: [null] }),
          toObjectType: z.string().meta({ examples: [null] }),
        }),
      )
      .output(BatchResponsePublicDefaultAssociationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCrmObjects202609ObjectType: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        associations: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        propertiesWithHistory: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectType: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        associations: z.array(PublicAssociationsForObjectSchema).meta({ examples: [null] }),
        properties: z
          .record(z.string(), z.string().meta({ examples: [null] }))
          .meta({
            description: 'Key-value pairs for setting properties for the new object.',
            examples: [null],
          }),
      }),
    )
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeBatchArchive: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        inputs: z.array(SimplePublicObjectIdSchema).meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeBatchCreate: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        inputs: z.array(SimplePublicObjectBatchInputForCreateSchema).meta({ examples: [null] }),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeBatchRead: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        idProperty: z
          .string()
          .meta({
            description:
              'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
            examples: [null],
          })
          .exactOptional(),
        inputs: z.array(SimplePublicObjectIdSchema).meta({ examples: [null] }),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description: 'Key-value pairs for setting properties for the new object.',
            examples: [null],
          }),
        propertiesWithHistory: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'Key-value pairs for setting properties for the new object and their histories.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeBatchUpdate: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        inputs: z.array(SimplePublicObjectBatchInputSchema).meta({ examples: [null] }),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeBatchUpsert: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        inputs: z.array(SimplePublicObjectBatchInputUpsertSchema).meta({ examples: [null] }),
      }),
    )
    .output(BatchResponseSimplePublicUpsertObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeMerge: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        objectIdToMerge: z
          .string()
          .meta({
            description: 'The ID of the object that will be merged into the primary object.',
            examples: [null],
          }),
        primaryObjectId: z
          .string()
          .meta({
            description: 'The ID of the primary object into which another object will be merged.',
            examples: [null],
          }),
      }),
    )
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeSearch: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({
            description: 'A paging cursor token for retrieving subsequent pages.',
            examples: [null],
          }),
        filterGroups: z
          .array(FilterGroupSchema)
          .meta({
            description: 'Up to 6 groups of filters defining additional query criteria.',
            examples: [null],
          }),
        limit: z
          .int32()
          .meta({
            description: 'The maximum results to return, up to 200 objects.',
            examples: [null],
          }),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description: 'A list of property names to include in the response.',
            examples: [null],
          }),
        query: z
          .string()
          .meta({
            description: 'The search query string, up to 3000 characters.',
            examples: [null],
          })
          .exactOptional(),
        sorts: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description: 'Specifies sorting order based on object properties.',
            examples: [null],
          }),
      }),
    )
    .output(CollectionResponseWithTotalSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609ObjectTypeObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        associations: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        idProperty: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        propertiesWithHistory: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(SimplePublicObjectWithAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjects202609ObjectTypeObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmObjects202609ObjectTypeObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        idProperty: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .record(z.string(), z.string().meta({ examples: [null] }))
          .meta({
            description: 'Key value pairs representing the properties of the object.',
            examples: [null],
          }),
      }),
    )
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        toObjectId: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
        body: z.array(AssociationSpecSchema).meta({ examples: [null] }),
      }),
    )
    .output(LabelsBetweenObjectPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        toObjectId: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
