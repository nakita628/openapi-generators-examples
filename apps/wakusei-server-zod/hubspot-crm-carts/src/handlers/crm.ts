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

export const getCrmObjects202609Carts = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/carts',
    tags: ['Basic'],
    summary: 'List',
    description:
      'Read a page of objects of the specified type. You can control the data returned by specifying the properties you want to include in the response. This endpoint is useful for retrieving a list of CRM objects with optional filtering and pagination capabilities.',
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

export const postCrmObjects202609Carts = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/carts',
    tags: ['Basic'],
    summary: 'Create',
    description:
      'Create a CRM object with the specified properties and receive a copy of the object, including its ID. This endpoint is useful for adding new objects to your CRM system with predefined properties. Documentation and examples for creating standard objects are provided.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(SimplePublicObjectInputForCreateSchema)
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609CartsBatchArchive = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/carts/batch/archive',
    tags: ['Batch'],
    summary: 'Batch archive objects',
    description:
      'Archive a batch of CRM objects identified by their IDs. This operation moves the specified objects to the recycling bin, effectively archiving them in bulk. It is useful for managing large sets of data that need to be archived simultaneously.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(BatchInputSimplePublicObjectIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609CartsBatchCreate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/carts/batch/create',
    tags: ['Batch'],
    summary: 'Batch create objects',
    description:
      'Create a batch of CRM objects in your HubSpot account. This endpoint allows you to create multiple objects at once by specifying their properties. The response will include a copy of each created object, including their IDs. This is useful for efficiently adding large sets of data to your CRM.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputForCreateSchema)
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609CartsBatchRead = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/carts/batch/read',
    tags: ['Batch'],
    summary: 'Read batch objects',
    description:
      'Retrieve a batch of CRM objects by their internal IDs or unique property values. This endpoint is useful for fetching multiple objects in a single request, allowing for efficient data retrieval. You can specify whether to include archived objects in the response.',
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
            'An array of SimplePublicObjectId objects, each containing an ID of an object to be read.',
          examples: [null],
        }),
      properties: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            'An array of strings representing the properties to be returned in the response. Each string specifies a property name.',
          examples: [null],
        }),
      propertiesWithHistory: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            'An array of strings representing the properties to be returned along with their history of previous values. Each string specifies a property name.',
          examples: [null],
        }),
    }),
  )
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609CartsBatchUpdate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/carts/batch/update',
    tags: ['Batch'],
    summary: 'Update batch objects',
    description:
      'Update a batch of CRM objects in your HubSpot account. This endpoint allows you to modify multiple objects at once by providing their properties. It is useful for bulk updates where you need to change information across several records simultaneously.',
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputSchema)
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609CartsBatchUpsert = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/carts/batch/upsert',
    tags: ['Batch'],
    summary: 'Upsert batch objects',
    description:
      'Create or update a batch of CRM objects by unique property values. This operation allows you to either insert new objects or update existing ones based on the provided unique identifiers. It is useful for bulk operations where you need to ensure that objects are up-to-date or added if they do not exist.',
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputUpsertSchema)
  .output(BatchResponseSimplePublicUpsertObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609CartsGdprDelete = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/carts/gdpr-delete',
    tags: ['Advanced'],
    summary: 'GDPR Delete',
    description:
      "Permanently delete a contact and all associated content to comply with GDPR regulations. This endpoint allows you to specify the contact using the 'idProperty' set to 'email' to identify the contact by their email address. If the email address is not found, it will be added to a blocklist, preventing its future use.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(PublicGdprDeleteInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609CartsMerge = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/carts/merge',
    tags: ['Advanced'],
    summary: 'Merge objects',
    description:
      'Merge two CRM objects of the same type in your HubSpot account. This operation combines the properties and associations of the specified objects, resulting in a single unified object. It is useful for consolidating duplicate records or integrating data from different sources.',
    successDescription: 'successful operation',
  })
  .input(PublicMergeInputSchema)
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609CartsSearch = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/carts/search',
    tags: ['Search'],
    summary: 'Search objects',
    description:
      'Search CRM objects of a specified type using various filters and criteria. This endpoint allows you to query CRM objects by specifying filter groups, sorting options, and properties to include in the response. It is useful for retrieving a customized list of objects based on specific search parameters.',
    successDescription: 'successful operation',
  })
  .input(PublicObjectSearchRequestSchema)
  .output(CollectionResponseWithTotalSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjects202609CartsCartId = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/carts/{cartId}',
    tags: ['Basic'],
    summary: 'Read',
    description:
      'Read an object identified by `{objectId}`. By default, `{objectId}` refers to the internal object ID, but it can also refer to any unique property value specified by the `idProperty` query parameter. You can control the response content using the `properties` query parameter to specify which properties to return.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      cartId: z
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

export const deleteCrmObjects202609CartsCartId = os
  .route({
    method: 'DELETE',
    path: '/crm/objects/2026-09/carts/{cartId}',
    tags: ['Basic'],
    summary: 'Archive',
    description:
      'Move an Object identified by `{objectId}` to the recycling bin. This operation is useful for temporarily removing objects without permanently deleting them, allowing for potential recovery or review before final deletion.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      cartId: z
        .string()
        .regex(/.+/)
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmObjects202609CartsCartId = os
  .route({
    method: 'PATCH',
    path: '/crm/objects/2026-09/carts/{cartId}',
    tags: ['Basic'],
    summary: 'Update',
    description:
      'Perform a partial update of an Object identified by `{objectId}`. `{objectId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param. Provided property values will be overwritten. Read-only and non-existent properties will be ignored. Properties values can be cleared by passing an empty string.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      cartId: z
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
            'An object containing key-value pairs representing the properties of the CRM object to be updated. Each key is a property name, and each value is the new value for that property. All properties are strings.',
          examples: [null],
        }),
    }),
  )
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjects202609CartsCartIdAssociationsToObjectType = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/carts/{cartId}/associations/{toObjectType}',
    tags: ['Basic'],
    summary: 'List Associations',
    description:
      'List all associations of an object by object type. This endpoint allows you to retrieve a list of associations for a specified object, identified by its type and ID, with another specified object type. The maximum number of associations that can be retrieved per call is 500.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      cartId: z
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
        'Create the default association type between two specified object types in HubSpot. This endpoint allows you to establish a generic association between two objects, identified by their object types and IDs. It is useful for linking related records in your CRM system.',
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
    summary: 'Create Association',
    description:
      'Set association labels between two records in the CRM system. This endpoint allows you to define relationships between objects by specifying association labels. It is useful for organizing and managing connections between different CRM entities, such as contacts and companies.',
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
      'Delete all associations between two CRM objects identified by their respective object types and IDs. This operation is useful for removing relationships between records when they are no longer relevant or needed.',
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
