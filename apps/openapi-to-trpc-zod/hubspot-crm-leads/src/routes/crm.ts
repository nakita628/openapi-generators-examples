import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssociationSpecSchema,
  BatchInputSimplePublicObjectBatchInputForCreateSchema,
  BatchInputSimplePublicObjectBatchInputSchema,
  BatchInputSimplePublicObjectBatchInputUpsertSchema,
  BatchInputSimplePublicObjectIdSchema,
  BatchResponsePublicDefaultAssociationSchema,
  BatchResponseSimplePublicObjectSchema,
  BatchResponseSimplePublicUpsertObjectSchema,
  CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema,
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  CollectionResponseWithTotalSimplePublicObjectSchema,
  LabelsBetweenObjectPairSchema,
  PublicGdprDeleteInputSchema,
  PublicMergeInputSchema,
  PublicObjectSearchRequestSchema,
  SimplePublicObjectIdSchema,
  SimplePublicObjectInputForCreateSchema,
  SimplePublicObjectSchema,
  SimplePublicObjectWithAssociationsSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmObjects202609Leads: t.procedure
    .input(
      z.object({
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
  postCrmObjects202609Leads: t.procedure
    .input(SimplePublicObjectInputForCreateSchema)
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609LeadsBatchArchive: t.procedure
    .input(BatchInputSimplePublicObjectIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609LeadsBatchCreate: t.procedure
    .input(BatchInputSimplePublicObjectBatchInputForCreateSchema)
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609LeadsBatchRead: t.procedure
    .input(
      z.object({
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
        inputs: z
          .array(SimplePublicObjectIdSchema)
          .meta({
            description:
              'An array of SimplePublicObjectId objects, each containing an ID of an object to be read. These IDs are used to specify which objects should be included in the batch read operation.',
            examples: [null],
          }),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings representing the properties to be returned for each object. If a specified property does not exist on an object, it will be ignored.',
            examples: [null],
          }),
        propertiesWithHistory: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings representing the properties to be returned along with their history of previous values. Using this parameter may reduce the number of objects that can be read in a single request.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609LeadsBatchUpdate: t.procedure
    .input(BatchInputSimplePublicObjectBatchInputSchema)
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609LeadsBatchUpsert: t.procedure
    .input(BatchInputSimplePublicObjectBatchInputUpsertSchema)
    .output(BatchResponseSimplePublicUpsertObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609LeadsGdprDelete: t.procedure
    .input(PublicGdprDeleteInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609LeadsMerge: t.procedure
    .input(PublicMergeInputSchema)
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609LeadsSearch: t.procedure
    .input(PublicObjectSearchRequestSchema)
    .output(CollectionResponseWithTotalSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609LeadsLeadsId: t.procedure
    .input(
      z.object({
        leadsId: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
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
  deleteCrmObjects202609LeadsLeadsId: t.procedure
    .input(
      z.object({
        leadsId: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmObjects202609LeadsLeadsId: t.procedure
    .input(
      z.object({
        leadsId: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
        idProperty: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .record(z.string(), z.string().meta({ examples: [null] }))
          .meta({
            description:
              "An object containing key-value pairs where each key is a property name and each value is the property's value. All properties are represented as strings.",
            examples: [null],
          }),
      }),
    )
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609LeadsLeadsIdAssociationsToObjectType: t.procedure
    .input(
      z.object({
        leadsId: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .default(500)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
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
