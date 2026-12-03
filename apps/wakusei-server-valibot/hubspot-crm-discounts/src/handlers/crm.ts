import { os } from '@orpc/server'
import * as v from 'valibot'
import {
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

export const getCrmObjects202609Discounts = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/discounts',
    tags: ['Basic'],
    summary: 'List',
    description:
      'Read a page of objects of a specified type in your HubSpot account. You can control the data returned by specifying certain properties, associations, and whether to include archived records. This endpoint supports pagination through the use of a cursor token.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      archived: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      associations: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      properties: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      propertiesWithHistory: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609Discounts = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/discounts',
    tags: ['Basic'],
    summary: 'Create',
    description:
      "Create a CRM object with the specified properties and receive a copy of the object, including its ID. This endpoint is useful for adding new objects to your CRM system and ensures that you receive the newly created object's details immediately.",
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(SimplePublicObjectInputForCreateSchema)
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609DiscountsBatchArchive = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/discounts/batch/archive',
    tags: ['Batch'],
    summary: 'Archive batch objects',
    description:
      'Archive a batch of CRM objects identified by their IDs. This operation moves the specified objects to the archive, effectively removing them from active use but retaining them for potential future restoration. This is useful for managing large sets of data that are no longer needed in active operations but may be required for historical or compliance purposes.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(BatchInputSimplePublicObjectIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609DiscountsBatchCreate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/discounts/batch/create',
    tags: ['Batch'],
    summary: 'Batch create objects',
    description:
      'Create a batch of CRM objects with specified properties in your HubSpot account. This endpoint allows you to efficiently create multiple objects in a single request, returning a copy of each object, including their IDs. It is useful for bulk data operations where multiple objects need to be created simultaneously.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputForCreateSchema)
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609DiscountsBatchRead = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/discounts/batch/read',
    tags: ['Batch'],
    summary: 'Read batch objects',
    description:
      'Retrieve a batch of CRM objects by their internal IDs or unique property values. This endpoint is useful for fetching multiple objects at once, allowing you to specify which properties to include in the response. It supports filtering for archived objects.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      archived: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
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
          'An array of SimplePublicObjectId objects, each containing an ID of the object to be read.',
        ),
        v.metadata({ examples: [null] }),
      ),
      properties: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the properties to be returned in the response for each object.',
        ),
        v.metadata({ examples: [null] }),
      ),
      propertiesWithHistory: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings specifying the properties to be returned along with their history of previous values.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609DiscountsBatchUpdate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/discounts/batch/update',
    tags: ['Batch'],
    summary: 'Update batch objects',
    description:
      'Update a batch of CRM objects by specifying their properties. This endpoint allows you to perform bulk updates on objects of a specified type, which can be useful for synchronizing data or applying changes across multiple records efficiently.',
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputSchema)
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609DiscountsBatchUpsert = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/discounts/batch/upsert',
    tags: ['Batch'],
    summary: 'Batch upsert objects',
    description:
      'Create or update a batch of CRM objects by their unique property values. This endpoint allows you to efficiently manage multiple objects in a single request, ensuring that existing objects are updated and new ones are created as needed.',
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputUpsertSchema)
  .output(BatchResponseSimplePublicUpsertObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609DiscountsGdprDelete = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/discounts/gdpr-delete',
    tags: ['Advanced'],
    summary: 'GDPR Delete',
    description:
      "Permanently delete a contact and all associated content to comply with GDPR regulations. This endpoint allows you to specify the contact by email using the optional 'idProperty' set to 'email'. If the email address is not found, it will be added to a blocklist to prevent future use.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(PublicGdprDeleteInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609DiscountsMerge = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/discounts/merge',
    tags: ['Advanced'],
    summary: 'Merge objects',
    description:
      'Merge two CRM objects of the same type in your HubSpot account. This operation combines the properties and associations of the specified objects, resulting in a single unified object. Use this endpoint to consolidate duplicate records or streamline data management.',
    successDescription: 'successful operation',
  })
  .input(PublicMergeInputSchema)
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609DiscountsSearch = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/discounts/search',
    tags: ['Search'],
    summary: 'Search',
    description:
      'Search for CRM objects of a specified type using various filters and criteria. This endpoint allows you to perform complex queries to retrieve objects that match specific conditions. The search results include the total number of matching objects and the objects themselves.',
    successDescription: 'successful operation',
  })
  .input(PublicObjectSearchRequestSchema)
  .output(CollectionResponseWithTotalSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjects202609DiscountsDiscountId = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/discounts/{discountId}',
    tags: ['Basic'],
    summary: 'Read',
    description:
      'Read an Object identified by `{objectId}`. `{objectId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param. Control what is returned via the `properties` query param.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      discountId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      archived: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      associations: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      idProperty: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      properties: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      propertiesWithHistory: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(SimplePublicObjectWithAssociationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmObjects202609DiscountsDiscountId = os
  .route({
    method: 'DELETE',
    path: '/crm/objects/2026-09/discounts/{discountId}',
    tags: ['Basic'],
    summary: 'Archive',
    description:
      'Move an object identified by `{objectId}` to the recycling bin. This operation allows you to archive an object of a specified type, effectively removing it from active use while retaining it in the system for potential future restoration.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      discountId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmObjects202609DiscountsDiscountId = os
  .route({
    method: 'PATCH',
    path: '/crm/objects/2026-09/discounts/{discountId}',
    tags: ['Basic'],
    summary: 'Update',
    description:
      'Perform a partial update of an Object identified by `{objectId}`. `{objectId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param. Provided property values will be overwritten. Read-only and non-existent properties will be ignored. Properties values can be cleared by passing an empty string.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      discountId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      idProperty: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      properties: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of property names to their values, where each property is represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjects202609DiscountsDiscountIdAssociationsToObjectType = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/discounts/{discountId}/associations/{toObjectType}',
    tags: ['Basic'],
    summary: 'List associations',
    description:
      'List all associations of a specified object by its type. This endpoint allows you to retrieve associations for a given object, identified by its type and ID, with another specified object type. The maximum number of results per call is limited to 500.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      discountId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '500',
          ),
          v.metadata({ examples: [null], default: 500 }),
        ),
      ),
    }),
  )
  .output(CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId =
  os
    .route({
      method: 'PUT',
      path: '/crm/objects/2026-09/{fromObjectType}/{fromObjectId}/associations/default/{toObjectType}/{toObjectId}',
      tags: ['Batch'],
      summary: 'Create Association',
      description:
        'Create the default association type between two specified object types in the CRM. This endpoint allows you to establish a generic link between two objects, identified by their types and IDs, facilitating the management of relationships within your HubSpot account.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        fromObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(BatchResponsePublicDefaultAssociationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId = os
  .route({
    method: 'PUT',
    path: '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
    tags: ['Basic'],
    summary: 'Create',
    description:
      "Set association labels between two records. This endpoint allows you to define specific labels for the association between two objects identified by their respective IDs. It's useful for categorizing or labeling the relationship between different CRM objects in your HubSpot account.",
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .output(LabelsBetweenObjectPairSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId = os
  .route({
    method: 'DELETE',
    path: '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
    tags: ['Basic'],
    summary: 'Delete',
    description:
      'Delete all associations between two specified records in your HubSpot account. This operation is useful when you need to remove any existing relationships between two objects identified by their respective IDs.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
