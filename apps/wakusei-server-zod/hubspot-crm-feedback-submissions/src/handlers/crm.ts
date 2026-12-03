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

export const getCrmObjects202609FeedbackSubmissions = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/feedback_submissions',
    tags: ['Basic'],
    summary: 'List',
    description:
      'Read a page of CRM objects of a specified type. Use the `properties` query parameter to control which properties are returned. This endpoint supports pagination and can include associated object IDs if specified.',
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

export const postCrmObjects202609FeedbackSubmissions = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/feedback_submissions',
    tags: ['Basic'],
    summary: 'Create',
    description:
      'Create a CRM object with the given properties and return a copy of the object, including the ID. Documentation and examples for creating standard objects is provided.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(SimplePublicObjectInputForCreateSchema)
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609FeedbackSubmissionsBatchArchive = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/feedback_submissions/batch/archive',
    tags: ['Batch'],
    summary: 'Batch archive objects',
    description:
      'Archive a batch of CRM objects by their IDs. This endpoint allows you to move multiple objects to the archive in a single request, which can be useful for bulk operations or cleanup tasks.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(BatchInputSimplePublicObjectIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609FeedbackSubmissionsBatchCreate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/feedback_submissions/batch/create',
    tags: ['Batch'],
    summary: 'Batch create objects',
    description:
      'Create a batch of CRM objects with specified properties in your HubSpot account. This endpoint allows you to efficiently create multiple objects in a single request, returning a copy of each created object including its ID. This is useful for bulk operations where multiple objects need to be created at once.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputForCreateSchema)
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609FeedbackSubmissionsBatchRead = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/feedback_submissions/batch/read',
    tags: ['Batch'],
    summary: 'Read batch objects',
    description:
      'Retrieve a batch of CRM objects by their internal IDs or unique property values. This endpoint allows you to specify the properties you wish to include in the response. It is useful for obtaining detailed information about multiple objects in a single request, which can be beneficial for data analysis or synchronization tasks.',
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
            'An array of SimplePublicObjectId objects, each representing an object to be read by its ID.',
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
            'An array of strings specifying the properties to be returned along with their history of previous values. If any specified properties are not present on the requested objects, they will be ignored.',
          examples: [null],
        }),
    }),
  )
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609FeedbackSubmissionsBatchUpdate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/feedback_submissions/batch/update',
    tags: ['Batch'],
    summary: 'Update batch objects',
    description:
      'Update a batch of CRM objects in your HubSpot account. This endpoint allows you to modify multiple objects of a specified type in a single request, streamlining the process of updating records. The request body should include the properties to be updated for each object.',
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputSchema)
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609FeedbackSubmissionsBatchUpsert = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/feedback_submissions/batch/upsert',
    tags: ['Batch'],
    summary: 'Upsert batch objects',
    description:
      'Create or update a batch of CRM objects using unique property values. This endpoint allows you to efficiently manage multiple objects in a single request, ensuring that existing objects are updated while new ones are created.',
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputUpsertSchema)
  .output(BatchResponseSimplePublicUpsertObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609FeedbackSubmissionsGdprDelete = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/feedback_submissions/gdpr-delete',
    tags: ['Advanced'],
    summary: 'GDPR Delete',
    description:
      "Permanently delete a contact and all associated content to comply with GDPR regulations. This endpoint allows you to specify the contact by email using the optional 'idProperty' set to 'email'. If the email address is not found, it will be added to a blocklist to prevent future use.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(PublicGdprDeleteInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609FeedbackSubmissionsMerge = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/feedback_submissions/merge',
    tags: ['Advanced'],
    summary: 'Merge objects',
    description:
      'Merge two CRM objects of the same type within your HubSpot account. This operation combines the properties and associations of both objects into a single object, identified by the primary object ID. Use this endpoint to streamline data management by eliminating duplicate records.',
    successDescription: 'successful operation',
  })
  .input(PublicMergeInputSchema)
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609FeedbackSubmissionsSearch = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/feedback_submissions/search',
    tags: ['Search'],
    summary: 'Search',
    description:
      'Search for CRM objects of a specified type using various filters and criteria. This endpoint allows you to perform complex searches by specifying filter groups, sorting options, and properties to include in the response. It is useful for retrieving a subset of objects that meet specific conditions.',
    successDescription: 'successful operation',
  })
  .input(PublicObjectSearchRequestSchema)
  .output(CollectionResponseWithTotalSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjects202609FeedbackSubmissionsFeedbackSubmissionId = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/feedback_submissions/{feedbackSubmissionId}',
    tags: ['Basic'],
    summary: 'Read',
    description:
      'Read an object identified by `{objectId}` in the HubSpot CRM. By default, `{objectId}` refers to the internal object ID, but you can specify any unique property value using the `idProperty` query parameter. Customize the response by selecting specific properties with the `properties` query parameter. This endpoint is useful for retrieving detailed information about a specific CRM object, including its properties, history, associations, and archived status.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      feedbackSubmissionId: z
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

export const deleteCrmObjects202609FeedbackSubmissionsFeedbackSubmissionId = os
  .route({
    method: 'DELETE',
    path: '/crm/objects/2026-09/feedback_submissions/{feedbackSubmissionId}',
    tags: ['Basic'],
    summary: 'Archive',
    description:
      'Move an Object identified by `{objectId}` to the recycling bin. This operation allows you to archive a specific CRM object, making it no longer active but still retrievable from the recycling bin if needed.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      feedbackSubmissionId: z
        .string()
        .regex(/.+/)
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmObjects202609FeedbackSubmissionsFeedbackSubmissionId = os
  .route({
    method: 'PATCH',
    path: '/crm/objects/2026-09/feedback_submissions/{feedbackSubmissionId}',
    tags: ['Basic'],
    summary: 'Update',
    description:
      'Perform a partial update of an object identified by `{objectId}`. The `{objectId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query parameter. Provided property values will be overwritten. Read-only and non-existent properties will be ignored. Property values can be cleared by passing an empty string.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      feedbackSubmissionId: z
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
            "An object containing key-value pairs where each key is a property name and each value is the property's value. All properties are represented as strings.",
          examples: [null],
        }),
    }),
  )
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjects202609FeedbackSubmissionsFeedbackSubmissionIdAssociationsToObjectType = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/feedback_submissions/{feedbackSubmissionId}/associations/{toObjectType}',
    tags: ['Basic'],
    summary: 'List associations',
    description:
      'List all associations of a specified object by object type. This endpoint allows you to retrieve associations between objects, with a limit of 500 associations per call. It is useful for understanding the relationships between different CRM objects.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      feedbackSubmissionId: z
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
        'Create the default association type between two specified object types in the CRM. This endpoint allows you to establish a generic link between two objects, identified by their respective types and IDs. It is useful for setting up basic relationships between CRM entities.',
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
      'Set association labels between two records in the CRM. This endpoint allows you to define relationships between different object types by specifying association labels. It is useful for organizing and managing the connections between various CRM objects.',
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
      'Delete all associations between two records identified by their object types and IDs. This operation removes the link between the specified objects, effectively disassociating them.',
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
