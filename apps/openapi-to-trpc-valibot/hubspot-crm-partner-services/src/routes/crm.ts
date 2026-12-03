import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getCrmObjects202609PartnerServices: t.procedure
    .input(
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        associations: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        properties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        propertiesWithHistory: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609PartnerServices: t.procedure
    .input(SimplePublicObjectInputForCreateSchema)
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609PartnerServicesBatchArchive: t.procedure
    .input(BatchInputSimplePublicObjectIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609PartnerServicesBatchCreate: t.procedure
    .input(BatchInputSimplePublicObjectBatchInputForCreateSchema)
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609PartnerServicesBatchRead: t.procedure
    .input(
      v.object({
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        idProperty: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        inputs: v.pipe(
          v.array(SimplePublicObjectIdSchema),
          v.description(
            'An array of SimplePublicObjectId objects, each containing an ID used to identify the objects to be read in the batch operation.',
          ),
          v.metadata({ examples: [null] }),
        ),
        properties: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the specific properties to be returned for each object in the batch.',
          ),
          v.metadata({ examples: [null] }),
        ),
        propertiesWithHistory: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings indicating the properties for which the history of previous values should be returned. Using this may reduce the maximum number of objects that can be read in a single request.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609PartnerServicesBatchUpdate: t.procedure
    .input(BatchInputSimplePublicObjectBatchInputSchema)
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609PartnerServicesBatchUpsert: t.procedure
    .input(BatchInputSimplePublicObjectBatchInputUpsertSchema)
    .output(BatchResponseSimplePublicUpsertObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609PartnerServicesGdprDelete: t.procedure
    .input(PublicGdprDeleteInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609PartnerServicesMerge: t.procedure
    .input(PublicMergeInputSchema)
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609PartnerServicesSearch: t.procedure
    .input(PublicObjectSearchRequestSchema)
    .output(CollectionResponseWithTotalSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609PartnerServicesPartnerServiceId: t.procedure
    .input(
      v.object({
        partnerServiceId: v.pipe(
          v.pipe(v.string(), v.regex(/.+/)),
          v.metadata({ examples: [null] }),
        ),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        associations: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        idProperty: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        properties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        propertiesWithHistory: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(SimplePublicObjectWithAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjects202609PartnerServicesPartnerServiceId: t.procedure
    .input(
      v.object({
        partnerServiceId: v.pipe(
          v.pipe(v.string(), v.regex(/.+/)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmObjects202609PartnerServicesPartnerServiceId: t.procedure
    .input(
      v.object({
        partnerServiceId: v.pipe(
          v.pipe(v.string(), v.regex(/.+/)),
          v.metadata({ examples: [null] }),
        ),
        idProperty: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        properties: v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An object containing key-value pairs where keys are property names and values are the new values to be set for those properties. Each property value is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609PartnerServicesPartnerServiceIdAssociationsToObjectType: t.procedure
    .input(
      v.object({
        partnerServiceId: v.pipe(
          v.pipe(v.string(), v.regex(/.+/)),
          v.metadata({ examples: [null] }),
        ),
        toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            500,
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId:
    t.procedure
      .input(
        v.object({
          fromObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
          fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
          toObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
          toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        }),
      )
      .output(BatchResponsePublicDefaultAssociationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: t.procedure
    .input(
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        body: v.pipe(v.array(AssociationSpecSchema), v.metadata({ examples: [null] })),
      }),
    )
    .output(LabelsBetweenObjectPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: t.procedure
    .input(
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
