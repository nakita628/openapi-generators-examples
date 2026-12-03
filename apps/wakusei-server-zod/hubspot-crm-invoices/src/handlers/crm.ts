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

export const getCrmObjects202609Invoices = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/invoices',
    tags: ['Basic'],
    summary: 'List',
    description:
      'Read a page of objects of a specified type in your HubSpot account. You can control the data returned by specifying which properties to include using the `properties` query parameter. This endpoint supports pagination and can return archived records if specified.',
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

export const postCrmObjects202609Invoices = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/invoices',
    tags: ['Basic'],
    summary: 'Create',
    description:
      'Create a CRM object with the specified properties and return a copy of the object, including its ID. This endpoint is useful for adding new objects to your CRM system, allowing you to define properties during creation. The response includes the newly created object details.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(SimplePublicObjectInputForCreateSchema)
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609InvoicesBatchArchive = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/invoices/batch/archive',
    tags: ['Batch'],
    summary: 'Archive batch',
    description:
      'Archive a batch of CRM objects by their IDs. This endpoint allows you to move multiple objects to the archive in a single request, which can be useful for managing large datasets or performing bulk operations efficiently.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(BatchInputSimplePublicObjectIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609InvoicesBatchCreate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/invoices/batch/create',
    tags: ['Batch'],
    summary: 'Batch create objects',
    description:
      'Create a batch of CRM objects with specified properties and return the created objects, including their IDs. This endpoint is useful for efficiently adding multiple objects to your CRM in a single request.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputForCreateSchema)
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609InvoicesBatchRead = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/invoices/batch/read',
    tags: ['Batch'],
    summary: 'Read batch objects',
    description:
      "Read a batch of CRM objects by their internal IDs or unique property values. This endpoint is useful for retrieving multiple objects in a single request, which can be more efficient than making individual requests for each object. The response includes the objects' details, and you can specify whether to include archived objects.",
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
            'An array of SimplePublicObjectId objects representing the IDs of the objects to be read.',
          examples: [null],
        }),
      properties: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            'An array of strings specifying the properties to be returned in the response. If any specified properties are not present on the requested objects, they will be ignored.',
          examples: [null],
        }),
      propertiesWithHistory: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            'An array of strings specifying the properties to be returned along with their history of previous values. Using this parameter may reduce the maximum number of objects that can be read in a single request.',
          examples: [null],
        }),
    }),
  )
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609InvoicesBatchUpdate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/invoices/batch/update',
    tags: ['Batch'],
    summary: 'Update batch objects',
    description:
      'Update a batch of CRM objects in your HubSpot account. This endpoint allows you to modify multiple objects at once by providing their details in the request body. It is useful for making bulk updates efficiently. The response includes the status of each update operation, and any errors encountered during the process.',
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputSchema)
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609InvoicesBatchUpsert = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/invoices/batch/upsert',
    tags: ['Batch'],
    summary: 'Upsert batch objects',
    description:
      'Create or update a batch of CRM objects by their unique property values in your HubSpot account. This operation allows you to efficiently manage multiple objects at once, ensuring that existing objects are updated and new objects are created as needed.',
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputUpsertSchema)
  .output(BatchResponseSimplePublicUpsertObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609InvoicesGdprDelete = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/invoices/gdpr-delete',
    tags: ['Advanced'],
    summary: 'GDPR Delete',
    description:
      "Permanently delete a contact and all associated content to comply with GDPR regulations. This operation ensures that the contact's data is fully removed. You can specify the contact by their email address using the 'idProperty' set to 'email'. If the email address is not found, it will be added to a blocklist to prevent future use.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(PublicGdprDeleteInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609InvoicesMerge = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/invoices/merge',
    tags: ['Advanced'],
    summary: 'Merge objects',
    description:
      'Merge two CRM objects of the same type in your HubSpot account. This operation combines the properties of the specified objects, resulting in a single unified object. It is useful for consolidating duplicate records and ensuring data consistency.',
    successDescription: 'successful operation',
  })
  .input(PublicMergeInputSchema)
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609InvoicesSearch = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/invoices/search',
    tags: ['Search'],
    summary: 'Search objects',
    description:
      'Search CRM objects of a specified type using the provided search criteria. This endpoint allows you to specify filters, sorting, and properties to be returned in the search results. It is useful for retrieving specific objects based on complex queries.',
    successDescription: 'successful operation',
  })
  .input(PublicObjectSearchRequestSchema)
  .output(CollectionResponseWithTotalSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjects202609InvoicesInvoiceId = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/invoices/{invoiceId}',
    tags: ['Basic'],
    summary: 'Read',
    description:
      'Read an Object identified by `objectId`. The `objectId` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param. Control what is returned via the `properties` query param.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      invoiceId: z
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

export const deleteCrmObjects202609InvoicesInvoiceId = os
  .route({
    method: 'DELETE',
    path: '/crm/objects/2026-09/invoices/{invoiceId}',
    tags: ['Basic'],
    summary: 'Archive',
    description:
      'Move an Object identified by `{objectId}` to the recycling bin. This operation allows you to archive a specific CRM object, making it inactive but not permanently deleting it from the system.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      invoiceId: z
        .string()
        .regex(/.+/)
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmObjects202609InvoicesInvoiceId = os
  .route({
    method: 'PATCH',
    path: '/crm/objects/2026-09/invoices/{invoiceId}',
    tags: ['Basic'],
    summary: 'Update',
    description:
      'Perform a partial update of an object identified by `objectId`. The `objectId` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query parameter. Provided property values will be overwritten, while read-only and non-existent properties will be ignored. Properties can be cleared by passing an empty string.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      invoiceId: z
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
            'An object containing key-value pairs representing the properties of the CRM object to be updated. Each key is a property name, and each value is the new value for that property. All properties are expected to be strings.',
          examples: [null],
        }),
    }),
  )
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjects202609InvoicesInvoiceIdAssociationsToObjectType = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/invoices/{invoiceId}/associations/{toObjectType}',
    tags: ['Basic'],
    summary: 'List associations',
    description:
      'List all associations of an object by object type. This endpoint allows you to retrieve associations between a specified object and another object type. The results are limited to 500 associations per call, making it suitable for handling large datasets in a paginated manner.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      invoiceId: z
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
      summary: 'Create association',
      description:
        'Create the default association type between two specified object types in the CRM. This endpoint allows you to establish a basic relationship between two objects, identified by their types and IDs, facilitating data organization and management within HubSpot.',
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
      'Set association labels between two records in the CRM. This endpoint allows you to define relationships between objects by specifying association labels, which can be useful for organizing and managing related data within your HubSpot account.',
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
      'Delete all associations between two specified CRM objects. This operation removes the link between the objects identified by their respective IDs.',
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
