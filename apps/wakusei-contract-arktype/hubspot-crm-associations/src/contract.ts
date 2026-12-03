import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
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
} from './components'

export const contract = {
  getCrmAssociations202609DefinitionsConfigurationsAll: oc
    .route({
      method: 'GET',
      path: '/crm/associations/2026-09/definitions/configurations/all',
      tags: ['Basic'],
      summary: 'Read All',
      description: 'Returns all user configurations available on a given portal',
      successDescription: 'successful operation',
    })
    .output(CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema),
  getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectType: oc
    .route({
      method: 'GET',
      path: '/crm/associations/2026-09/definitions/configurations/{fromObjectType}/{toObjectType}',
      tags: ['Basic'],
      summary: 'Read',
      description:
        'Returns user configurations on all association definitions between two object types',
      successDescription: 'successful operation',
    })
    .input(type({ fromObjectType: type('string'), toObjectType: type('string') }))
    .output(CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreate: oc
    .route({
      method: 'POST',
      path: '/crm/associations/2026-09/definitions/configurations/{fromObjectType}/{toObjectType}/batch/create',
      tags: ['Batch'],
      summary: 'Create',
      description: 'Batch create user configurations between two object types',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      type({
        fromObjectType: type('string'),
        toObjectType: type('string'),
        inputs: type(PublicAssociationDefinitionConfigurationCreateRequestSchema)
          .array()
          .describe(
            'An array of PublicAssociationDefinitionConfigurationCreateRequest objects, each defining a user-defined association configuration to be created. This property is required.',
          ),
      }),
    )
    .output(BatchResponsePublicAssociationDefinitionUserConfigurationSchema),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurge: oc
    .route({
      method: 'POST',
      path: '/crm/associations/2026-09/definitions/configurations/{fromObjectType}/{toObjectType}/batch/purge',
      tags: ['Batch'],
      summary: 'Delete',
      description: 'Batch delete user configurations between two object types',
      successDescription: 'successful operation',
    })
    .input(
      type({
        fromObjectType: type('string'),
        toObjectType: type('string'),
        inputs: type(PublicAssociationSpecSchema)
          .array()
          .describe(
            'An array of PublicAssociationSpec objects, each specifying the details of an association to be processed in the batch operation.',
          ),
      }),
    )
    .output(BatchResponseSchema),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdate: oc
    .route({
      method: 'POST',
      path: '/crm/associations/2026-09/definitions/configurations/{fromObjectType}/{toObjectType}/batch/update',
      tags: ['Batch'],
      summary: 'Update',
      description: 'Batch update user configurations between two object types',
      successDescription: 'successful operation',
    })
    .input(
      type({
        fromObjectType: type('string'),
        toObjectType: type('string'),
        inputs: type(PublicAssociationDefinitionConfigurationUpdateRequestSchema)
          .array()
          .describe(
            'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects, each representing a configuration update for an association definition. This property is required.',
          ),
      }),
    )
    .output(BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema),
  postCrmAssociations202609UsageHighUsageReportUserId: oc
    .route({
      method: 'POST',
      path: '/crm/associations/2026-09/usage/high-usage-report/{userId}',
      tags: ['Basic'],
      summary: 'Report high usage',
      description:
        'Requests a report of all objects in the portal which have a high usage of associations',
      successDescription: 'successful operation',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ReportCreationResponseSchema),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchArchive: oc
    .route({
      method: 'POST',
      path: '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/batch/archive',
      tags: ['Batch'],
      summary: 'Remove associations',
      description: 'Batch delete associations for objects',
      successDescription: 'successful operation',
    })
    .input(
      type({
        fromObjectType: type('string'),
        toObjectType: type('string'),
        inputs: type(PublicAssociationMultiArchiveSchema)
          .array()
          .describe(
            'An array of PublicAssociationMultiArchive objects, each specifying the associations to be archived. This is a required field.',
          ),
      }),
    )
    .output(BatchResponseSchema),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchAssociateDefault: oc
    .route({
      method: 'POST',
      path: '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/batch/associate/default',
      tags: ['Batch'],
      summary: ' Create Default Associations',
      description: 'Create the default (most generic) association type between two object types',
      successDescription: 'successful operation',
    })
    .input(
      type({
        fromObjectType: type('string'),
        toObjectType: type('string'),
        inputs: type(PublicDefaultAssociationMultiPostSchema)
          .array()
          .describe(
            'An array of PublicDefaultAssociationMultiPost objects, each specifying the details of the default association to be created between two objects. This property is required.',
          ),
      }),
    )
    .output(BatchResponsePublicDefaultAssociationSchema),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchCreate: oc
    .route({
      method: 'POST',
      path: '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/batch/create',
      tags: ['Batch'],
      summary: 'Associate records (labelled)',
      description: 'Batch create associations for objects',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      type({
        fromObjectType: type('string'),
        toObjectType: type('string'),
        inputs: type(PublicAssociationMultiPostSchema)
          .array()
          .describe(
            'An array of PublicAssociationMultiPost objects, each specifying the details of an association to be created. This includes the source and target objects and the types of associations to be applied.',
          ),
      }),
    )
    .output(BatchResponseLabelsBetweenObjectPairSchema),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchLabelsArchive: oc
    .route({
      method: 'POST',
      path: '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/batch/labels/archive',
      tags: ['Batch'],
      summary: 'Delete Specific Labels',
      description:
        'Batch delete specific association labels for objects. Deleting an unlabeled association will also delete all labeled associations between those two objects',
      successDescription: 'successful operation',
    })
    .input(
      type({
        fromObjectType: type('string'),
        toObjectType: type('string'),
        inputs: type(PublicAssociationMultiPostSchema)
          .array()
          .describe(
            'An array of PublicAssociationMultiPost objects, each specifying the details of an association to be created. This includes the source and target objects and the types of associations to be applied.',
          ),
      }),
    )
    .output(BatchResponseSchema),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchRead: oc
    .route({
      method: 'POST',
      path: '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/batch/read',
      tags: ['Batch'],
      summary: 'Retrieve associations',
      description:
        "Batch read associations for objects to specific object type. The 'after' field in a returned paging object  can be added alongside the 'id' to retrieve the next page of associations from that objectId. The 'link' field is deprecated and should be ignored. Note: The 'paging' field will only be present if there are more pages and absent otherwise.",
      successDescription: 'successful operation',
    })
    .input(
      type({
        fromObjectType: type('string'),
        toObjectType: type('string'),
        inputs: type(PublicFetchAssociationsBatchRequestSchema)
          .array()
          .describe(
            'An array of PublicFetchAssociationsBatchRequest objects, each specifying the details for fetching associations for a particular object. This property is required.',
          ),
      }),
    )
    .output(BatchResponsePublicAssociationMultiWithLabelSchema),
  getCrmAssociations202609FromObjectTypeToObjectTypeLabels: oc
    .route({
      method: 'GET',
      path: '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/labels',
      tags: ['Basic'],
      summary: 'Read',
      description: 'Returns all association types between two object types',
      successDescription: 'successful operation',
    })
    .input(type({ fromObjectType: type('string'), toObjectType: type('string') }))
    .output(CollectionResponseAssociationSpecWithLabelNoPagingSchema),
  postCrmAssociations202609FromObjectTypeToObjectTypeLabels: oc
    .route({
      method: 'POST',
      path: '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/labels',
      tags: ['Basic'],
      summary: 'Create',
      description: 'Create a user defined association definition',
      successDescription: 'successful operation',
    })
    .input(
      type({
        fromObjectType: type('string'),
        toObjectType: type('string'),
        'inverseLabel?': type('string').describe(
          'A string representing the inverse label for the association. This property is optional.',
        ),
        label: type('string').describe(
          'A string representing the label for the association. This is a required property.',
        ),
        name: type('string').describe(
          'A string representing the name of the association definition. This is a required property.',
        ),
      }),
    )
    .output(CollectionResponseAssociationSpecWithLabelNoPagingSchema),
  putCrmAssociations202609FromObjectTypeToObjectTypeLabels: oc
    .route({
      method: 'PUT',
      path: '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/labels',
      tags: ['Basic'],
      summary: 'Update',
      description: 'Update a user defined association definition',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      type({
        fromObjectType: type('string'),
        toObjectType: type('string'),
        associationTypeId: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('An integer representing the unique identifier for the association type.'),
        'inverseLabel?': type('string').describe(
          'A string representing the inverse label for the association.',
        ),
        label: type('string').describe('A string representing the label for the association.'),
      }),
    ),
  deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeId: oc
    .route({
      method: 'DELETE',
      path: '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/labels/{associationTypeId}',
      tags: ['Basic'],
      summary: 'Delete',
      description: 'Deletes an association definition',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      type({
        associationTypeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        fromObjectType: type('string'),
        toObjectType: type('string'),
      }),
    ),
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId: oc
    .route({
      method: 'PUT',
      path: '/crm/objects/2026-09/{fromObjectType}/{fromObjectId}/associations/default/{toObjectType}/{toObjectId}',
      tags: ['Batch'],
      summary: 'Associate records (default)',
      description: 'Create the default (most generic) association type between two object types',
      successDescription: 'successful operation',
    })
    .input(
      type({
        fromObjectId: type('string'),
        fromObjectType: type('string'),
        toObjectId: type('string'),
        toObjectType: type('string'),
      }),
    )
    .output(BatchResponsePublicDefaultAssociationSchema),
  getCrmObjects202609ObjectType: oc
    .route({
      method: 'GET',
      path: '/crm/objects/2026-09/{objectType}',
      tags: ['Basic'],
      summary: 'List',
      description:
        'Read a page of objects. Control what is returned via the `properties` query param.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        objectType: type('string'),
        'after?': type('string'),
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'associations?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'properties?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'propertiesWithHistory?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema),
  postCrmObjects202609ObjectType: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}',
      tags: ['Basic'],
      summary: 'Create',
      description:
        'Create a CRM object with the given properties and return a copy of the object, including the ID. Documentation and examples for creating standard objects is provided.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      type({
        objectType: type('string'),
        associations: type(PublicAssociationsForObjectSchema)
          .array()
          .describe(
            "An array of objects that define associations between the new object and existing objects. Each association is represented by a 'PublicAssociationsForObject' object.",
          ),
        properties: type({ '[string]': 'string' }).describe(
          'Key-value pairs for setting properties for the new object.',
        ),
      }),
    )
    .output(SimplePublicObjectSchema),
  postCrmObjects202609ObjectTypeBatchArchive: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}/batch/archive',
      tags: ['Batch'],
      summary: 'Archive a batch of objects by ID',
      description: 'Archive a batch of objects identified by their IDs.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      type({
        objectType: type('string'),
        inputs: type(SimplePublicObjectIdSchema)
          .array()
          .describe(
            'An array of objects, each containing a simple public object ID. This array is used to specify the objects that are included in the batch operation.',
          ),
      }),
    ),
  postCrmObjects202609ObjectTypeBatchCreate: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}/batch/create',
      tags: ['Batch'],
      summary: 'Create a batch of objects',
      description: 'Create a batch of CRM objects with specified properties and associations.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      type({
        objectType: type('string'),
        inputs: type(SimplePublicObjectBatchInputForCreateSchema)
          .array()
          .describe(
            'An array of objects to be created, where each object is defined by the SimplePublicObjectBatchInputForCreate schema.',
          ),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema),
  postCrmObjects202609ObjectTypeBatchRead: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}/batch/read',
      tags: ['Batch'],
      summary: 'Read a batch of objects by internal ID, or unique property values',
      description:
        'Retrieve a batch of CRM objects using their internal IDs or unique property values.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        objectType: type('string'),
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'idProperty?': type('string').describe(
          'A unique property used to identify objects instead of the default ID.',
        ),
        inputs: type(SimplePublicObjectIdSchema)
          .array()
          .describe(
            'An array of SimplePublicObjectId objects, each containing an ID of an object to be read in the batch.',
          ),
        properties: type('string[]').describe(
          'Key-value pairs for setting properties for the new object.',
        ),
        propertiesWithHistory: type('string[]').describe(
          'Key-value pairs for setting properties for the new object and their histories.',
        ),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema),
  postCrmObjects202609ObjectTypeBatchUpdate: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}/batch/update',
      tags: ['Batch'],
      summary: 'Update a batch of objects by internal ID, or unique property values',
      description:
        'Update a batch of CRM objects using their internal IDs or unique property values.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        objectType: type('string'),
        inputs: type(SimplePublicObjectBatchInputSchema)
          .array()
          .describe(
            'An array of SimplePublicObjectBatchInput objects, each containing the properties and associations necessary for creating or updating a CRM object. This array is required and must include at least one item.',
          ),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema),
  postCrmObjects202609ObjectTypeBatchUpsert: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}/batch/upsert',
      tags: ['Batch'],
      summary: 'Upsert a batch of CRM objects by their internal ID or unique property values.',
      description:
        'Upsert a batch of CRM objects, creating new records or updating existing ones based on their internal IDs or unique property values.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        objectType: type('string'),
        inputs: type(SimplePublicObjectBatchInputUpsertSchema)
          .array()
          .describe(
            'An array of objects to be upserted, each represented by a SimplePublicObjectBatchInputUpsert object.',
          ),
      }),
    )
    .output(BatchResponseSimplePublicUpsertObjectSchema),
  postCrmObjects202609ObjectTypeGdprDelete: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}/gdpr-delete',
      tags: ['Advanced'],
      summary: 'GDPR DELETE',
      description:
        "Permanently delete a contact and all associated content to follow GDPR. Use optional property 'idProperty' set to 'email' to identify contact by email address. If email address is not found, the email address will be added to a blocklist and prevent it from being used in the future.",
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      type({
        objectType: type('string'),
        'idProperty?': type('string').describe('ID property'),
        objectId: type('string').describe('ID of the object'),
      }),
    ),
  postCrmObjects202609ObjectTypeMerge: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}/merge',
      tags: ['Advanced'],
      summary:
        'Merge two CRM objects of the specified type, combining their properties and associations into a single object.',
      description: 'Merge two CRM objects of the specified type into one.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        objectType: type('string'),
        objectIdToMerge: type('string').describe(
          'The unique identifier of the CRM object that will be merged into the primary object.',
        ),
        primaryObjectId: type('string').describe(
          'The unique identifier of the CRM object that will remain after the merge.',
        ),
      }),
    )
    .output(SimplePublicObjectSchema),
  postCrmObjects202609ObjectTypeSearch: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}/search',
      tags: ['Search'],
      summary: 'Search objects',
      description:
        'Search CRM objects of a specified type using the provided criteria. This endpoint allows you to filter and sort objects based on various properties, making it useful for retrieving specific data sets from your CRM. The search results include the total number of matching objects.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        objectType: type('string'),
        after: type('string').describe(
          'A string representing the paging cursor token of the last successfully read resource. This is used for pagination to retrieve the next set of results.',
        ),
        filterGroups: type(FilterGroupSchema)
          .array()
          .describe(
            'An array of filter groups used to specify the criteria for the search. Each filter group contains a set of filters that are combined using logical AND operations.',
          ),
        limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'An integer specifying the maximum number of results to return per page.',
        ),
        properties: type('string[]').describe(
          'An array of strings specifying the properties to be returned in the search results. If any specified properties are not present on the requested objects, they will be ignored.',
        ),
        'query?': type('string').describe(
          'A string representing a search query to be applied across all searchable properties.',
        ),
        sorts: type('string[]').describe(
          "An array of strings specifying the sorting order of the search results. Each string represents a property name and the direction of sorting (e.g., 'propertyName ASC' or 'propertyName DESC').",
        ),
      }),
    )
    .output(CollectionResponseWithTotalSimplePublicObjectSchema),
  getCrmObjects202609ObjectTypeObjectId: oc
    .route({
      method: 'GET',
      path: '/crm/objects/2026-09/{objectType}/{objectId}',
      tags: ['Basic'],
      summary: 'Read',
      description:
        'Read an Object identified by `{objectId}`. `{objectId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param.  Control what is returned via the `properties` query param.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        objectId: type('string'),
        objectType: type('string'),
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'associations?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'idProperty?': type('string'),
        'properties?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'propertiesWithHistory?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(SimplePublicObjectWithAssociationsSchema),
  deleteCrmObjects202609ObjectTypeObjectId: oc
    .route({
      method: 'DELETE',
      path: '/crm/objects/2026-09/{objectType}/{objectId}',
      tags: ['Basic'],
      summary: 'Archive',
      description: 'Move an Object identified by `{objectId}` to the recycling bin.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(type({ objectId: type('string'), objectType: type('string') })),
  patchCrmObjects202609ObjectTypeObjectId: oc
    .route({
      method: 'PATCH',
      path: '/crm/objects/2026-09/{objectType}/{objectId}',
      tags: ['Basic'],
      summary: 'Update',
      description:
        'Perform a partial update of an Object identified by `{objectId}`. `{objectId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param. Provided property values will be overwritten. Read-only and non-existent properties will be ignored. Properties values can be cleared by passing an empty string.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        objectId: type('string'),
        objectType: type('string'),
        'idProperty?': type('string'),
        properties: type({ '[string]': 'string' }).describe(
          'Key value pairs representing the properties of the object.',
        ),
      }),
    )
    .output(SimplePublicObjectSchema),
  getCrmObjects202609ObjectTypeObjectIdAssociationsToObjectType: oc
    .route({
      method: 'GET',
      path: '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}',
      tags: ['Basic'],
      summary: 'Retrieve all associations by object type',
      description:
        'Retrieve all associations between a specific record and an object type. Limit 500 per call.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        objectId: type('string'),
        objectType: type('string'),
        toObjectType: type('string'),
        'after?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema),
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: oc
    .route({
      method: 'PUT',
      path: '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
      tags: ['Basic'],
      summary: 'Associate records (labelled)',
      description: 'Set association labels between two records.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      type({
        objectId: type('string'),
        objectType: type('string'),
        toObjectId: type('string'),
        toObjectType: type('string'),
      }),
    )
    .output(LabelsBetweenObjectPairSchema),
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: oc
    .route({
      method: 'DELETE',
      path: '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
      tags: ['Basic'],
      summary: 'Delete associations between two records',
      description: 'deletes all associations between two records.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      type({
        objectId: type('string'),
        objectType: type('string'),
        toObjectId: type('string'),
        toObjectType: type('string'),
      }),
    ),
}
