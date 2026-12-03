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
  PublicMergeInputSchema,
  PublicObjectSearchRequestSchema,
  SimplePublicObjectIdSchema,
  SimplePublicObjectInputForCreateSchema,
  SimplePublicObjectSchema,
  SimplePublicObjectWithAssociationsSchema,
} from '../components'

export const getCrmObjects202609Projects = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/projects',
    tags: ['Basic'],
    summary: 'List',
    description:
      'Read a page of CRM objects of a specified type. You can control the data returned by specifying the properties you want to include in the response. This endpoint supports pagination and allows you to retrieve associated object IDs and archived records.',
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

export const postCrmObjects202609Projects = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/projects',
    tags: ['Basic'],
    summary: 'Create',
    description:
      'Create a CRM object with the specified properties and receive a copy of the object, including its ID. This endpoint allows for the creation of standard objects, with documentation and examples provided to assist in the process.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(SimplePublicObjectInputForCreateSchema)
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609ProjectsBatchArchive = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/projects/batch/archive',
    tags: ['Batch'],
    summary: 'Batch archive objects',
    description:
      'Archive a batch of CRM objects by their IDs. This operation moves the specified objects to the recycling bin, effectively archiving them. Use this endpoint to manage large sets of objects that need to be archived simultaneously.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(BatchInputSimplePublicObjectIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609ProjectsBatchCreate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/projects/batch/create',
    tags: ['Batch'],
    summary: 'Batch create objects',
    description:
      'Create a batch of CRM objects with specified properties in HubSpot. This endpoint allows you to create multiple objects in a single request, making it efficient for bulk operations. The response includes the created objects along with their IDs. Use this endpoint to streamline the creation of large datasets within your CRM.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputForCreateSchema)
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609ProjectsBatchRead = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/projects/batch/read',
    tags: ['Batch'],
    summary: 'Batch read objects',
    description:
      'Read a batch of CRM objects by their internal IDs or unique property values. This endpoint allows you to retrieve multiple objects in a single request, which is useful for efficiently gathering data on a set of objects. You can specify whether to include archived objects in the results.',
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
            'A string representing the name of a property whose values are unique for the object type. This property is used to identify objects uniquely.',
          examples: [null],
        })
        .exactOptional(),
      inputs: z
        .array(SimplePublicObjectIdSchema)
        .meta({
          description:
            'An array of SimplePublicObjectId objects, each representing an object to be read in the batch operation.',
          examples: [null],
        }),
      properties: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            'An array of strings specifying the properties to be returned for each object in the batch. If a specified property is not present on an object, it will be ignored.',
          examples: [null],
        }),
      propertiesWithHistory: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            'An array of strings specifying the properties to be returned along with their history of previous values for each object in the batch. If a specified property is not present on an object, it will be ignored.',
          examples: [null],
        }),
    }),
  )
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609ProjectsBatchUpdate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/projects/batch/update',
    tags: ['Batch'],
    summary: 'Update batch objects',
    description:
      'Update a batch of CRM objects in your HubSpot account. This endpoint allows you to modify multiple objects at once by providing their details in the request body. It is useful for bulk updates where you need to change properties for several objects simultaneously. The response will include the status of each update operation.',
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputSchema)
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609ProjectsBatchUpsert = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/projects/batch/upsert',
    tags: ['Batch'],
    summary: 'Upsert batch objects',
    description:
      'Create or update a batch of CRM objects by their unique property values. This endpoint allows for efficient management of multiple objects in a single request, ensuring that each object is either created or updated based on the provided unique identifiers.',
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputUpsertSchema)
  .output(BatchResponseSimplePublicUpsertObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609ProjectsMerge = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/projects/merge',
    tags: ['Advanced'],
    summary: 'Merge objects',
    description:
      "Merge two CRM objects of the same type in your HubSpot account. This operation combines the properties of the specified objects into a single object, retaining the primary object's ID. Use this endpoint to consolidate duplicate records or unify data under a single object.",
    successDescription: 'successful operation',
  })
  .input(PublicMergeInputSchema)
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609ProjectsSearch = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/projects/search',
    tags: ['Search'],
    summary: 'Search',
    description:
      'Search for CRM objects of a specified type using various filters and criteria. This endpoint allows you to perform complex queries to find objects that match specific conditions. It returns a collection of objects that meet the search criteria, along with the total count of results.',
    successDescription: 'successful operation',
  })
  .input(PublicObjectSearchRequestSchema)
  .output(CollectionResponseWithTotalSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjects202609ProjectsProjectId = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/projects/{projectId}',
    tags: ['Basic'],
    summary: 'Read',
    description:
      'Read an Object identified by `{objectId}`. `{objectId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param. Control what is returned via the `properties` query param.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      projectId: z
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

export const deleteCrmObjects202609ProjectsProjectId = os
  .route({
    method: 'DELETE',
    path: '/crm/objects/2026-09/projects/{projectId}',
    tags: ['Basic'],
    summary: 'Archive',
    description:
      'Move an Object identified by `{objectId}` to the recycling bin. This operation allows you to archive a specific CRM object, effectively removing it from active use while retaining it in the system for potential recovery or auditing purposes.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      projectId: z
        .string()
        .regex(/.+/)
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmObjects202609ProjectsProjectId = os
  .route({
    method: 'PATCH',
    path: '/crm/objects/2026-09/projects/{projectId}',
    tags: ['Basic'],
    summary: 'Update',
    description:
      'Perform a partial update of an Object identified by `{objectId}`. `{objectId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param. Provided property values will be overwritten. Read-only and non-existent properties will be ignored. Properties values can be cleared by passing an empty string.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      projectId: z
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
            "An object containing key-value pairs where each key is a property name and the value is the property's value. All properties are represented as strings.",
          examples: [null],
        }),
    }),
  )
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjects202609ProjectsProjectIdAssociationsToObjectType = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/projects/{projectId}/associations/{toObjectType}',
    tags: ['Basic'],
    summary: 'List associations',
    description:
      'List all associations of an object by object type. This endpoint allows you to retrieve associations between specified object types, with a limit of 500 associations per call. It is useful for understanding the relationships between different CRM objects in your HubSpot account.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      projectId: z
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
        'Create the default association type between two specified object types in HubSpot. This endpoint is useful for establishing a basic link between two CRM objects, allowing for more organized data management and relationship tracking.',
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

export const postCrmObjects202609ObjectTypeGdprDelete = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/{objectType}/gdpr-delete',
    tags: ['Advanced'],
    summary: 'GDPR Delete',
    description:
      "Permanently delete a contact and all associated content to comply with GDPR regulations. This operation can identify a contact by email address using the optional 'idProperty' set to 'email'. If the email address is not found, it will be added to a blocklist to prevent future use.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      objectType: z.string().meta({ examples: [null] }),
      idProperty: z
        .string()
        .meta({
          description:
            'A string specifying the name of a property whose values are unique for this object type. It can be used to identify the contact by a property other than the object ID, such as an email address.',
          examples: [null],
        })
        .exactOptional(),
      objectId: z
        .string()
        .meta({
          description:
            'A string representing the unique identifier of the object to be deleted. This is a required field.',
          examples: [null],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId = os
  .route({
    method: 'PUT',
    path: '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
    tags: ['Basic'],
    summary: 'Create association',
    description:
      'Set association labels between two records in the CRM. This endpoint allows you to define relationships between different object types by specifying association labels. It is useful for linking related records, such as associating a contact with a company or a deal with a contact.',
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
      'Delete all associations between two specified records in the CRM. This operation is useful for removing links between objects when they are no longer related or when cleaning up data.',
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
