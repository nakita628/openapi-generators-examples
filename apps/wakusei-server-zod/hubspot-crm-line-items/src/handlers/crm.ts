import { os } from '@orpc/server'
import * as z from 'zod'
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

export const getCrmObjects202609LineItems = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/line_items',
    tags: ['Basic'],
    summary: 'List',
    description:
      'Read a page of objects of a specified type in your HubSpot account. You can control the data returned by specifying desired properties through query parameters. This endpoint is useful for retrieving a list of CRM objects, such as contacts or deals, with optional filtering and pagination.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      archived: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
      associations: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      properties: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      propertiesWithHistory: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609LineItems = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/line_items',
    tags: ['Basic'],
    summary: 'Create',
    description:
      'Create a CRM object with the specified properties and return a copy of the object, including its ID. This endpoint allows you to create standard objects in your HubSpot account, and provides documentation and examples for the process.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(SimplePublicObjectInputForCreateSchema)
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609LineItemsBatchArchive = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/line_items/batch/archive',
    tags: ['Batch'],
    summary: 'Batch archive objects',
    description:
      'Archive a batch of CRM objects by their IDs. This endpoint allows you to move multiple objects of a specified type to the recycling bin in a single request, which can be useful for bulk data management and cleanup operations.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(BatchInputSimplePublicObjectIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609LineItemsBatchCreate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/line_items/batch/create',
    tags: ['Batch'],
    summary: 'Batch create objects',
    description:
      'Create a batch of CRM objects of a specified type in your HubSpot account. This endpoint allows you to create multiple objects in a single request, which can be useful for efficiently importing data or synchronizing with external systems. The response will include the details of the created objects, including their IDs.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputForCreateSchema)
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609LineItemsBatchRead = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/line_items/batch/read',
    tags: ['Batch'],
    summary: 'Read batch objects',
    description:
      'Retrieve a batch of CRM objects by their internal IDs or unique property values. This endpoint allows you to specify which properties and property histories to return for each object. It supports filtering results to include only archived objects if needed.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      archived: z
        .stringbool()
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
            'An array of SimplePublicObjectId objects, each containing an ID of a CRM object to be read.',
          examples: [null],
        }),
      properties: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            'An array of strings representing the names of the properties to be returned in the response.',
          examples: [null],
        }),
      propertiesWithHistory: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            'An array of strings representing the names of the properties for which the history of previous values should be returned.',
          examples: [null],
        }),
    }),
  )
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609LineItemsBatchUpdate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/line_items/batch/update',
    tags: ['Batch'],
    summary: 'Update batch objects',
    description:
      'Update a batch of CRM objects in your HubSpot account. This endpoint allows you to modify multiple objects simultaneously by providing their updated properties. It is useful for bulk updates where changes need to be applied to several records at once.',
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputSchema)
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609LineItemsBatchUpsert = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/line_items/batch/upsert',
    tags: ['Batch'],
    summary: 'Upsert batch objects',
    description:
      'Create or update a batch of CRM objects by their unique property values. This endpoint allows for efficient management of multiple objects in a single request, ensuring that existing objects are updated and new ones are created as needed.',
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputUpsertSchema)
  .output(BatchResponseSimplePublicUpsertObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609LineItemsGdprDelete = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/line_items/gdpr-delete',
    tags: ['Advanced'],
    summary: 'GDPR Delete',
    description:
      "Permanently delete a contact and all associated content to comply with GDPR regulations. This endpoint allows you to identify the contact by setting the 'idProperty' to 'email'. If the email address is not found, it will be added to a blocklist to prevent future use.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(PublicGdprDeleteInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609LineItemsMerge = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/line_items/merge',
    tags: ['Advanced'],
    summary: 'Merge objects',
    description:
      "Merge two CRM objects of the same type in HubSpot. This endpoint allows you to combine two objects into a single entity, retaining the primary object's ID and merging the properties and associations from the secondary object.",
    successDescription: 'successful operation',
  })
  .input(PublicMergeInputSchema)
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609LineItemsSearch = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/line_items/search',
    tags: ['Search'],
    summary: 'Search',
    description:
      'Search for CRM objects of a specified type using various filters and criteria. This endpoint allows you to perform complex searches and retrieve objects that match the specified conditions. It is useful for finding specific records based on property values or other attributes.',
    successDescription: 'successful operation',
  })
  .input(PublicObjectSearchRequestSchema)
  .output(CollectionResponseWithTotalSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjects202609LineItemsLineItemId = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/line_items/{lineItemId}',
    tags: ['Basic'],
    summary: 'Read',
    description:
      'Read an object identified by `objectId` in your HubSpot account. By default, `objectId` refers to the internal object ID, but you can specify a unique property using the `idProperty` query parameter. Use the `properties` query parameter to control which properties are returned in the response.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      lineItemId: z
        .string()
        .regex(/.+/)
        .meta({ examples: [null] }),
      archived: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
      associations: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      idProperty: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      properties: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      propertiesWithHistory: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(SimplePublicObjectWithAssociationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmObjects202609LineItemsLineItemId = os
  .route({
    method: 'DELETE',
    path: '/crm/objects/2026-09/line_items/{lineItemId}',
    tags: ['Basic'],
    summary: 'Archive',
    description:
      'Move an Object identified by `{objectId}` to the recycling bin. This operation allows you to archive a specific CRM object, effectively removing it from active use while retaining the option to restore it later if needed.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      lineItemId: z
        .string()
        .regex(/.+/)
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmObjects202609LineItemsLineItemId = os
  .route({
    method: 'PATCH',
    path: '/crm/objects/2026-09/line_items/{lineItemId}',
    tags: ['Basic'],
    summary: 'Update',
    description:
      'Perform a partial update of an Object identified by `{objectId}`. `{objectId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param. Provided property values will be overwritten. Read-only and non-existent properties will be ignored. Properties values can be cleared by passing an empty string.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      lineItemId: z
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
            'An object containing key-value pairs where keys are property names and values are the new property values. Each property value is a string.',
          examples: [null],
        }),
    }),
  )
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjects202609LineItemsLineItemIdAssociationsToObjectType = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/line_items/{lineItemId}/associations/{toObjectType}',
    tags: ['Basic'],
    summary: 'List associations',
    description:
      'List all associations of an object by object type. This endpoint allows you to retrieve associations between objects, with a limit of 500 associations per call. It is useful for understanding the relationships between different objects in your CRM.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      lineItemId: z
        .string()
        .regex(/.+/)
        .meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(500)
        .meta({ examples: [null] })
        .exactOptional(),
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
        'Create the default association type between two specified object types in HubSpot. This endpoint is useful for establishing a generic relationship between different CRM objects, such as associating a contact with a company.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        fromObjectId: z.string().meta({ examples: [null] }),
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectId: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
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
      'Set association labels between two records in the HubSpot CRM. This endpoint allows you to define specific association labels between two objects identified by their unique IDs. It is useful for organizing and categorizing relationships between different CRM objects.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      objectId: z.string().meta({ examples: [null] }),
      objectType: z.string().meta({ examples: [null] }),
      toObjectId: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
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
      'Delete all associations between two specified CRM objects. This endpoint is useful for removing relationships between objects when they are no longer relevant or needed.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      objectId: z.string().meta({ examples: [null] }),
      objectType: z.string().meta({ examples: [null] }),
      toObjectId: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
