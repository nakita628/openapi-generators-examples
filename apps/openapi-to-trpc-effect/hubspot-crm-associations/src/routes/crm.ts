import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .output(
      Schema.toStandardSchemaV1(
        CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            inputs: Schema.Array(
              PublicAssociationDefinitionConfigurationCreateRequestSchema,
            ).annotate({
              description:
                'An array of PublicAssociationDefinitionConfigurationCreateRequest objects, each defining a user-defined association configuration to be created. This property is required.',
              jsonSchemaExamples: [null],
            }),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(BatchResponsePublicAssociationDefinitionUserConfigurationSchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurge:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            inputs: Schema.Array(PublicAssociationSpecSchema).annotate({
              description:
                'An array of PublicAssociationSpec objects, each specifying the details of an association to be processed in the batch operation.',
              jsonSchemaExamples: [null],
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(BatchResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            inputs: Schema.Array(
              PublicAssociationDefinitionConfigurationUpdateRequestSchema,
            ).annotate({
              description:
                'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects, each representing a configuration update for an association definition. This property is required.',
              jsonSchemaExamples: [null],
            }),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCrmAssociations202609UsageHighUsageReportUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportCreationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(PublicAssociationMultiArchiveSchema).annotate({
            description:
              'An array of PublicAssociationMultiArchive objects, each specifying the associations to be archived. This is a required field.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchAssociateDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(PublicDefaultAssociationMultiPostSchema).annotate({
            description:
              'An array of PublicDefaultAssociationMultiPost objects, each specifying the details of the default association to be created between two objects. This property is required.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponsePublicDefaultAssociationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(PublicAssociationMultiPostSchema).annotate({
            description:
              'An array of PublicAssociationMultiPost objects, each specifying the details of an association to be created. This includes the source and target objects and the types of associations to be applied.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseLabelsBetweenObjectPairSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchLabelsArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(PublicAssociationMultiPostSchema).annotate({
            description:
              'An array of PublicAssociationMultiPost objects, each specifying the details of an association to be created. This includes the source and target objects and the types of associations to be applied.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(PublicFetchAssociationsBatchRequestSchema).annotate({
            description:
              'An array of PublicFetchAssociationsBatchRequest objects, each specifying the details for fetching associations for a particular object. This property is required.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponsePublicAssociationMultiWithLabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseAssociationSpecWithLabelNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          associationTypeId: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'An integer representing the unique identifier for the association type.',
            jsonSchemaExamples: [null],
          }),
          inverseLabel: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string representing the inverse label for the association.',
              jsonSchemaExamples: [null],
            }),
          ),
          label: Schema.String.annotate({
            description: 'A string representing the label for the association.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inverseLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string representing the inverse label for the association. This property is optional.',
              jsonSchemaExamples: [null],
            }),
          ),
          label: Schema.String.annotate({
            description:
              'A string representing the label for the association. This is a required property.',
            jsonSchemaExamples: [null],
          }),
          name: Schema.String.annotate({
            description:
              'A string representing the name of the association definition. This is a required property.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseAssociationSpecWithLabelNoPagingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          associationTypeId: Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [null],
          }),
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            fromObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            toObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(BatchResponsePublicDefaultAssociationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCrmObjects202609ObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
          associations: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          limit: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          properties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          propertiesWithHistory: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          associations: Schema.Array(PublicAssociationsForObjectSchema).annotate({
            description:
              "An array of objects that define associations between the new object and existing objects. Each association is represented by a 'PublicAssociationsForObject' object.",
            jsonSchemaExamples: [null],
          }),
          properties: Schema.Record(
            Schema.String,
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description: 'Key-value pairs for setting properties for the new object.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SimplePublicObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeBatchArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(SimplePublicObjectIdSchema).annotate({
            description:
              'An array of objects, each containing a simple public object ID. This array is used to specify the objects that are included in the batch operation.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeBatchCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(SimplePublicObjectBatchInputForCreateSchema).annotate({
            description:
              'An array of objects to be created, where each object is defined by the SimplePublicObjectBatchInputForCreate schema.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseSimplePublicObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeBatchRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
          idProperty: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A unique property used to identify objects instead of the default ID.',
              jsonSchemaExamples: [null],
            }),
          ),
          inputs: Schema.Array(SimplePublicObjectIdSchema).annotate({
            description:
              'An array of SimplePublicObjectId objects, each containing an ID of an object to be read in the batch.',
            jsonSchemaExamples: [null],
          }),
          properties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate(
            {
              description: 'Key-value pairs for setting properties for the new object.',
              jsonSchemaExamples: [null],
            },
          ),
          propertiesWithHistory: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'Key-value pairs for setting properties for the new object and their histories.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseSimplePublicObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeBatchUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(SimplePublicObjectBatchInputSchema).annotate({
            description:
              'An array of SimplePublicObjectBatchInput objects, each containing the properties and associations necessary for creating or updating a CRM object. This array is required and must include at least one item.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseSimplePublicObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeBatchUpsert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(SimplePublicObjectBatchInputUpsertSchema).annotate({
            description:
              'An array of objects to be upserted, each represented by a SimplePublicObjectBatchInputUpsert object.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseSimplePublicUpsertObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeGdprDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          idProperty: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID property', jsonSchemaExamples: [null] }),
          ),
          objectId: Schema.String.annotate({
            description: 'ID of the object',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectIdToMerge: Schema.String.annotate({
            description:
              'The unique identifier of the CRM object that will be merged into the primary object.',
            jsonSchemaExamples: [null],
          }),
          primaryObjectId: Schema.String.annotate({
            description:
              'The unique identifier of the CRM object that will remain after the merge.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SimplePublicObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          after: Schema.String.annotate({
            description:
              'A string representing the paging cursor token of the last successfully read resource. This is used for pagination to retrieve the next set of results.',
            jsonSchemaExamples: [null],
          }),
          filterGroups: Schema.Array(FilterGroupSchema).annotate({
            description:
              'An array of filter groups used to specify the criteria for the search. Each filter group contains a set of filters that are combined using logical AND operations.',
            jsonSchemaExamples: [null],
          }),
          limit: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'An integer specifying the maximum number of results to return per page.',
            jsonSchemaExamples: [null],
          }),
          properties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate(
            {
              description:
                'An array of strings specifying the properties to be returned in the search results. If any specified properties are not present on the requested objects, they will be ignored.',
              jsonSchemaExamples: [null],
            },
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string representing a search query to be applied across all searchable properties.',
              jsonSchemaExamples: [null],
            }),
          ),
          sorts: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
            description:
              "An array of strings specifying the sorting order of the search results. Each string represents a property name and the direction of sorting (e.g., 'propertyName ASC' or 'propertyName DESC').",
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseWithTotalSimplePublicObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609ObjectTypeObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
          associations: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          idProperty: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          properties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          propertiesWithHistory: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SimplePublicObjectWithAssociationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjects202609ObjectTypeObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmObjects202609ObjectTypeObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          idProperty: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          properties: Schema.Record(
            Schema.String,
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description: 'Key value pairs representing the properties of the object.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SimplePublicObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609ObjectTypeObjectIdAssociationsToObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(500)))
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          body: Schema.Array(AssociationSpecSchema).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelsBetweenObjectPairSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
