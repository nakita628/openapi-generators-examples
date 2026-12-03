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
          'An array of SimplePublicObjectId objects, each representing an object to be read by its ID.',
        ),
        v.metadata({ examples: [null] }),
      ),
      properties: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings specifying the properties to be returned in the response. If any specified properties are not present on the requested objects, they will be ignored.',
        ),
        v.metadata({ examples: [null] }),
      ),
      propertiesWithHistory: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings specifying the properties to be returned along with their history of previous values. If any specified properties are not present on the requested objects, they will be ignored.',
        ),
        v.metadata({ examples: [null] }),
      ),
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
    v.object({
      feedbackSubmissionId: v.pipe(
        v.pipe(v.string(), v.regex(/.+/)),
        v.metadata({ examples: [null] }),
      ),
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
    v.object({
      feedbackSubmissionId: v.pipe(
        v.pipe(v.string(), v.regex(/.+/)),
        v.metadata({ examples: [null] }),
      ),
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
    v.object({
      feedbackSubmissionId: v.pipe(
        v.pipe(v.string(), v.regex(/.+/)),
        v.metadata({ examples: [null] }),
      ),
      idProperty: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      properties: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          "An object containing key-value pairs where each key is a property name and each value is the property's value. All properties are represented as strings.",
        ),
        v.metadata({ examples: [null] }),
      ),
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
    v.object({
      feedbackSubmissionId: v.pipe(
        v.pipe(v.string(), v.regex(/.+/)),
        v.metadata({ examples: [null] }),
      ),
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
        'Create the default association type between two specified object types in the CRM. This endpoint allows you to establish a generic link between two objects, identified by their respective types and IDs. It is useful for setting up basic relationships between CRM entities.',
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
    summary: 'Create Association',
    description:
      'Set association labels between two records in the CRM. This endpoint allows you to define relationships between different object types by specifying association labels. It is useful for organizing and managing the connections between various CRM objects.',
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
      'Delete all associations between two records identified by their object types and IDs. This operation removes the link between the specified objects, effectively disassociating them.',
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
