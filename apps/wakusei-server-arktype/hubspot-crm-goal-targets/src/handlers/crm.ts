import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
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
    type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'idProperty?': type('string').describe(
        'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
      ),
      inputs: type(SimplePublicObjectIdSchema)
        .array()
        .describe(
          'An array of SimplePublicObjectId objects, each representing an object to be read by its ID.',
        ),
      properties: type('string[]').describe(
        'An array of strings representing the properties to be returned in the response. If any specified properties are not present on the requested objects, they will be ignored.',
      ),
      propertiesWithHistory: type('string[]').describe(
        'An array of strings representing the properties to be returned along with their history of previous values. If any specified properties are not present on the requested objects, they will be ignored.',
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
    type({
      goalTargetId: type('string').and(/.+/),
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
  .input(type({ goalTargetId: type('string').and(/.+/) }))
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
    type({
      goalTargetId: type('string').and(/.+/),
      'idProperty?': type('string'),
      properties: type({ '[string]': 'string' }).describe(
        "An object containing key-value pairs where each key is a property name and each value is the property's value. All properties are represented as strings.",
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
    type({
      goalTargetId: type('string').and(/.+/),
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
      type({
        fromObjectId: type('string'),
        fromObjectType: type('string'),
        toObjectId: type('string'),
        toObjectType: type('string'),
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
    type({
      objectId: type('string'),
      objectType: type('string'),
      toObjectId: type('string'),
      toObjectType: type('string'),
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
    type({
      objectId: type('string'),
      objectType: type('string'),
      toObjectId: type('string'),
      toObjectType: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
