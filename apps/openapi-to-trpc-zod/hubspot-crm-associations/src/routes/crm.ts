import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssociationSpecSchema,
  BatchResponseLabelsBetweenObjectPairSchema,
  BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema,
  BatchResponsePublicAssociationDefinitionUserConfigurationSchema,
  BatchResponsePublicAssociationMultiWithLabelSchema,
  BatchResponsePublicDefaultAssociationSchema,
  BatchResponseSchema,
  BatchResponseSimplePublicObjectSchema,
  BatchResponseSimplePublicUpsertObjectSchema,
  CollectionResponseAssociationSpecWithLabelNoPagingSchema,
  CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema,
  CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema,
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  CollectionResponseWithTotalSimplePublicObjectSchema,
  FilterGroupSchema,
  LabelsBetweenObjectPairSchema,
  PublicAssociationDefinitionConfigurationCreateRequestSchema,
  PublicAssociationDefinitionConfigurationUpdateRequestSchema,
  PublicAssociationMultiArchiveSchema,
  PublicAssociationMultiPostSchema,
  PublicAssociationSpecSchema,
  PublicAssociationsForObjectSchema,
  PublicDefaultAssociationMultiPostSchema,
  PublicFetchAssociationsBatchRequestSchema,
  ReportCreationResponseSchema,
  SimplePublicObjectBatchInputForCreateSchema,
  SimplePublicObjectBatchInputSchema,
  SimplePublicObjectBatchInputUpsertSchema,
  SimplePublicObjectIdSchema,
  SimplePublicObjectSchema,
  SimplePublicObjectWithAssociationsSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmAssociations202609DefinitionsConfigurationsAll: t.procedure
    .output(CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectType: t.procedure
    .input(
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    )
    .output(CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreate:
    t.procedure
      .input(
        z.object({
          fromObjectType: z.string().meta({ examples: [null] }),
          toObjectType: z.string().meta({ examples: [null] }),
          inputs: z
            .array(PublicAssociationDefinitionConfigurationCreateRequestSchema)
            .meta({
              description:
                'An array of PublicAssociationDefinitionConfigurationCreateRequest objects, each defining a user-defined association configuration to be created. This property is required.',
              examples: [null],
            }),
        }),
      )
      .output(BatchResponsePublicAssociationDefinitionUserConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurge:
    t.procedure
      .input(
        z.object({
          fromObjectType: z.string().meta({ examples: [null] }),
          toObjectType: z.string().meta({ examples: [null] }),
          inputs: z
            .array(PublicAssociationSpecSchema)
            .meta({
              description:
                'An array of PublicAssociationSpec objects, each specifying the details of an association to be processed in the batch operation.',
              examples: [null],
            }),
        }),
      )
      .output(BatchResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdate:
    t.procedure
      .input(
        z.object({
          fromObjectType: z.string().meta({ examples: [null] }),
          toObjectType: z.string().meta({ examples: [null] }),
          inputs: z
            .array(PublicAssociationDefinitionConfigurationUpdateRequestSchema)
            .meta({
              description:
                'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects, each representing a configuration update for an association definition. This property is required.',
              examples: [null],
            }),
        }),
      )
      .output(BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCrmAssociations202609UsageHighUsageReportUserId: t.procedure
    .input(z.object({ userId: z.int32().meta({ examples: [null] }) }))
    .output(ReportCreationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchArchive: t.procedure
    .input(
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
        inputs: z
          .array(PublicAssociationMultiArchiveSchema)
          .meta({
            description:
              'An array of PublicAssociationMultiArchive objects, each specifying the associations to be archived. This is a required field.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchAssociateDefault: t.procedure
    .input(
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
        inputs: z
          .array(PublicDefaultAssociationMultiPostSchema)
          .meta({
            description:
              'An array of PublicDefaultAssociationMultiPost objects, each specifying the details of the default association to be created between two objects. This property is required.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponsePublicDefaultAssociationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchCreate: t.procedure
    .input(
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
        inputs: z
          .array(PublicAssociationMultiPostSchema)
          .meta({
            description:
              'An array of PublicAssociationMultiPost objects, each specifying the details of an association to be created. This includes the source and target objects and the types of associations to be applied.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseLabelsBetweenObjectPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchLabelsArchive: t.procedure
    .input(
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
        inputs: z
          .array(PublicAssociationMultiPostSchema)
          .meta({
            description:
              'An array of PublicAssociationMultiPost objects, each specifying the details of an association to be created. This includes the source and target objects and the types of associations to be applied.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchRead: t.procedure
    .input(
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
        inputs: z
          .array(PublicFetchAssociationsBatchRequestSchema)
          .meta({
            description:
              'An array of PublicFetchAssociationsBatchRequest objects, each specifying the details for fetching associations for a particular object. This property is required.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponsePublicAssociationMultiWithLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    )
    .output(CollectionResponseAssociationSpecWithLabelNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
        associationTypeId: z
          .int32()
          .meta({
            description: 'An integer representing the unique identifier for the association type.',
            examples: [null],
          }),
        inverseLabel: z
          .string()
          .meta({
            description: 'A string representing the inverse label for the association.',
            examples: [null],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description: 'A string representing the label for the association.',
            examples: [null],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
        inverseLabel: z
          .string()
          .meta({
            description:
              'A string representing the inverse label for the association. This property is optional.',
            examples: [null],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description:
              'A string representing the label for the association. This is a required property.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({
            description:
              'A string representing the name of the association definition. This is a required property.',
            examples: [null],
          }),
      }),
    )
    .output(CollectionResponseAssociationSpecWithLabelNoPagingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeId: t.procedure
    .input(
      z.object({
        associationTypeId: z.int32().meta({ examples: [null] }),
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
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
        associations: z
          .array(PublicAssociationsForObjectSchema)
          .meta({
            description:
              "An array of objects that define associations between the new object and existing objects. Each association is represented by a 'PublicAssociationsForObject' object.",
            examples: [null],
          }),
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
        inputs: z
          .array(SimplePublicObjectIdSchema)
          .meta({
            description:
              'An array of objects, each containing a simple public object ID. This array is used to specify the objects that are included in the batch operation.',
            examples: [null],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeBatchCreate: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        inputs: z
          .array(SimplePublicObjectBatchInputForCreateSchema)
          .meta({
            description:
              'An array of objects to be created, where each object is defined by the SimplePublicObjectBatchInputForCreate schema.',
            examples: [null],
          }),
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
            description: 'A unique property used to identify objects instead of the default ID.',
            examples: [null],
          })
          .exactOptional(),
        inputs: z
          .array(SimplePublicObjectIdSchema)
          .meta({
            description:
              'An array of SimplePublicObjectId objects, each containing an ID of an object to be read in the batch.',
            examples: [null],
          }),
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
        inputs: z
          .array(SimplePublicObjectBatchInputSchema)
          .meta({
            description:
              'An array of SimplePublicObjectBatchInput objects, each containing the properties and associations necessary for creating or updating a CRM object. This array is required and must include at least one item.',
            examples: [null],
          }),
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
        inputs: z
          .array(SimplePublicObjectBatchInputUpsertSchema)
          .meta({
            description:
              'An array of objects to be upserted, each represented by a SimplePublicObjectBatchInputUpsert object.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseSimplePublicUpsertObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeGdprDelete: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        idProperty: z
          .string()
          .meta({ description: 'ID property', examples: [null] })
          .exactOptional(),
        objectId: z.string().meta({ description: 'ID of the object', examples: [null] }),
      }),
    )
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
            description:
              'The unique identifier of the CRM object that will be merged into the primary object.',
            examples: [null],
          }),
        primaryObjectId: z
          .string()
          .meta({
            description:
              'The unique identifier of the CRM object that will remain after the merge.',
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
            description:
              'A string representing the paging cursor token of the last successfully read resource. This is used for pagination to retrieve the next set of results.',
            examples: [null],
          }),
        filterGroups: z
          .array(FilterGroupSchema)
          .meta({
            description:
              'An array of filter groups used to specify the criteria for the search. Each filter group contains a set of filters that are combined using logical AND operations.',
            examples: [null],
          }),
        limit: z
          .int32()
          .meta({
            description: 'An integer specifying the maximum number of results to return per page.',
            examples: [null],
          }),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings specifying the properties to be returned in the search results. If any specified properties are not present on the requested objects, they will be ignored.',
            examples: [null],
          }),
        query: z
          .string()
          .meta({
            description:
              'A string representing a search query to be applied across all searchable properties.',
            examples: [null],
          })
          .exactOptional(),
        sorts: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              "An array of strings specifying the sorting order of the search results. Each string represents a property name and the direction of sorting (e.g., 'propertyName ASC' or 'propertyName DESC').",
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
  getCrmObjects202609ObjectTypeObjectIdAssociationsToObjectType: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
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
