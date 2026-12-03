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

export const getCrmObjects202609GoalTargets = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/goal_targets',
    tags: ['Basic'],
    summary: 'Retrieve goal targets',
    description:
      'Read a page of goal targets. Control what is returned via the `properties` query param.',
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

export const postCrmObjects202609GoalTargets = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/goal_targets',
    tags: ['Basic'],
    summary: 'Create a goal target',
    description:
      'Create a goal target with the given properties and return a copy of the object, including the ID. Documentation and examples for creating standard goal targets is provided.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(SimplePublicObjectInputForCreateSchema)
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609GoalTargetsBatchArchive = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/goal_targets/batch/archive',
    tags: ['Batch'],
    summary: 'Archive a batch of goal targets by ID',
    description: 'Archive multiple goal targets in a single batch operation using their IDs.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(BatchInputSimplePublicObjectIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609GoalTargetsBatchCreate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/goal_targets/batch/create',
    tags: ['Batch'],
    summary: 'Create a batch of goal targets',
    description: 'Create multiple goal targets in a single batch operation.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputForCreateSchema)
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609GoalTargetsBatchRead = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/goal_targets/batch/read',
    tags: ['Batch'],
    summary: 'Read a batch of goal targets by internal ID, or unique property values',
    description:
      'Retrieve records by record ID or include the `idProperty` parameter to retrieve records by a custom unique value property. ',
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
          'An array of strings representing the properties to be returned in the response. If any specified properties are not present on the requested objects, they will be ignored.',
        ),
        v.metadata({ examples: [null] }),
      ),
      propertiesWithHistory: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the properties to be returned along with their history of previous values. If any specified properties are not present on the requested objects, they will be ignored.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609GoalTargetsBatchUpdate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/goal_targets/batch/update',
    tags: ['Batch'],
    summary: 'Update a batch of goal targets by internal ID, or unique property values',
    description:
      'Update multiple goal targets in a single batch operation using their internal IDs or unique property values.',
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputSchema)
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609GoalTargetsBatchUpsert = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/goal_targets/batch/upsert',
    tags: ['Batch'],
    summary: 'Create or update a batch of goal targets by unique property values',
    description:
      'Create or update records identified by a unique property value as specified by the `idProperty` query param. `idProperty` query param refers to a property whose values are unique for the object.',
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputUpsertSchema)
  .output(BatchResponseSimplePublicUpsertObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609GoalTargetsGdprDelete = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/goal_targets/gdpr-delete',
    tags: ['Advanced'],
    summary: 'GDPR Delete',
    description:
      "Permanently delete a contact and all associated content to comply with GDPR regulations. This endpoint allows you to identify the contact by email address using the optional 'idProperty' set to 'email'. If the email address is not found, it will be added to a blocklist to prevent future use.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(PublicGdprDeleteInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609GoalTargetsMerge = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/goal_targets/merge',
    tags: ['Advanced'],
    summary: 'Merge goal targets',
    description: 'Merge two goal targets',
    successDescription: 'successful operation',
  })
  .input(PublicMergeInputSchema)
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609GoalTargetsSearch = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/goal_targets/search',
    tags: ['Search'],
    summary: 'Search for goal targets',
    description: 'Search for goal targets using specified criteria.',
    successDescription: 'successful operation',
  })
  .input(PublicObjectSearchRequestSchema)
  .output(CollectionResponseWithTotalSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjects202609GoalTargetsGoalTargetId = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/goal_targets/{goalTargetId}',
    tags: ['Basic'],
    summary: 'Retrieve a goal target',
    description:
      'Read an Object identified by `{goalTargetId}`. `{goalTargetId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param.  Control what is returned via the `properties` query param.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      goalTargetId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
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

export const deleteCrmObjects202609GoalTargetsGoalTargetId = os
  .route({
    method: 'DELETE',
    path: '/crm/objects/2026-09/goal_targets/{goalTargetId}',
    tags: ['Basic'],
    summary: 'Delete a goal target',
    description: 'Move an Object identified by `{goalTargetId}` to the recycling bin.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      goalTargetId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmObjects202609GoalTargetsGoalTargetId = os
  .route({
    method: 'PATCH',
    path: '/crm/objects/2026-09/goal_targets/{goalTargetId}',
    tags: ['Basic'],
    summary: 'Update a goal target',
    description:
      'Perform a partial update of an Object identified by `{goalTargetId}`or optionally a unique property value as specified by the `idProperty` query param. `{goalTargetId}` refers to the internal object ID by default, and the `idProperty` query param refers to a property whose values are unique for the object. Provided property values will be overwritten. Read-only and non-existent properties will result in an error. Properties values can be cleared by passing an empty string.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      goalTargetId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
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

export const getCrmObjects202609GoalTargetsGoalTargetIdAssociationsToObjectType = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/goal_targets/{goalTargetId}/associations/{toObjectType}',
    tags: ['Basic'],
    summary: 'List associations',
    description:
      'List all associations of an object by object type. This endpoint allows you to retrieve associations between different object types, with a limit of 500 results per call. It is useful for understanding the relationships between various CRM objects.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      goalTargetId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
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
        'Create the default association between two CRM object types in HubSpot. This endpoint is used to establish a generic association between specified objects, identified by their types and IDs.',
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
      'Set association labels between two records in the CRM. This endpoint allows you to define relationships between different object types by specifying association labels. It is useful for organizing and managing relationships between various CRM records.',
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
      'Delete all associations between two specified records in the CRM. This operation is useful when you need to disassociate two objects completely, removing any existing links between them.',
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
