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
  getCrmObjects202609Taxes: t.procedure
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
  postCrmObjects202609Taxes: t.procedure
    .input(SimplePublicObjectInputForCreateSchema)
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609TaxesBatchArchive: t.procedure
    .input(BatchInputSimplePublicObjectIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609TaxesBatchCreate: t.procedure
    .input(BatchInputSimplePublicObjectBatchInputForCreateSchema)
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609TaxesBatchRead: t.procedure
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
            "An array of SimplePublicObjectId objects, each representing an object to be read. Each object must have an 'id' property.",
          ),
          v.metadata({ examples: [null] }),
        ),
        properties: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings specifying the properties to be returned for each object. If a specified property is not present on an object, it will be ignored.',
          ),
          v.metadata({ examples: [null] }),
        ),
        propertiesWithHistory: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings specifying the properties to be returned along with their history of previous values. If a specified property is not present on an object, it will be ignored.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609TaxesBatchUpdate: t.procedure
    .input(BatchInputSimplePublicObjectBatchInputSchema)
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609TaxesBatchUpsert: t.procedure
    .input(BatchInputSimplePublicObjectBatchInputUpsertSchema)
    .output(BatchResponseSimplePublicUpsertObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609TaxesGdprDelete: t.procedure
    .input(PublicGdprDeleteInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609TaxesMerge: t.procedure
    .input(PublicMergeInputSchema)
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609TaxesSearch: t.procedure
    .input(PublicObjectSearchRequestSchema)
    .output(CollectionResponseWithTotalSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609TaxesTaxId: t.procedure
    .input(
      v.object({
        taxId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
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
  deleteCrmObjects202609TaxesTaxId: t.procedure
    .input(
      v.object({
        taxId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmObjects202609TaxesTaxId: t.procedure
    .input(
      v.object({
        taxId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
        idProperty: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        properties: v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An object containing key-value pairs where keys are property names and values are the corresponding property values. Each value is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609TaxesTaxIdAssociationsToObjectType: t.procedure
    .input(
      v.object({
        taxId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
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
