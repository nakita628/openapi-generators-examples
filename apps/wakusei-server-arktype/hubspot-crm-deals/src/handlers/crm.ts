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

export const getCrmObjects20260903 = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/0-3',
    tags: ['Basic'],
    summary: 'List',
    description: 'Read a page of deals. Control what is returned via the `properties` query param.',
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

export const postCrmObjects20260903 = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/0-3',
    tags: ['Basic'],
    summary: 'Create',
    description:
      'Create a deal with the given properties and return a copy of the object, including the ID. Documentation and examples for creating standard deals is provided.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(SimplePublicObjectInputForCreateSchema)
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects20260903BatchArchive = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/0-3/batch/archive',
    tags: ['Batch'],
    summary: 'Archive a batch of deals by ID',
    description: 'Archive multiple deals using their IDs.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(BatchInputSimplePublicObjectIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects20260903BatchCreate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/0-3/batch/create',
    tags: ['Batch'],
    summary: 'Create a batch of deals',
    description: 'Create multiple deals in a single request.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputForCreateSchema)
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects20260903BatchRead = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/0-3/batch/read',
    tags: ['Batch'],
    summary: 'Read a batch of deals by internal ID, or unique property values',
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
          'An array of SimplePublicObjectId objects, each representing an object to be read in the batch operation.',
        ),
      properties: type('string[]').describe(
        'Key-value pairs for setting properties for the new object.',
      ),
      propertiesWithHistory: type('string[]').describe(
        'Key-value pairs for setting properties for the new object and their histories.',
      ),
    }),
  )
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects20260903BatchUpdate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/0-3/batch/update',
    tags: ['Batch'],
    summary: 'Update a batch of deals by internal ID, or unique property values',
    description: 'Update multiple deals using their internal IDs or unique property values.',
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputSchema)
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects20260903BatchUpsert = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/0-3/batch/upsert',
    tags: ['Batch'],
    summary: 'Create or update a batch of deals by unique property values',
    description:
      'Create or update records identified by a unique property value as specified by the `idProperty` query param. `idProperty` query param refers to a property whose values are unique for the object.',
    successDescription: 'successful operation',
  })
  .input(BatchInputSimplePublicObjectBatchInputUpsertSchema)
  .output(BatchResponseSimplePublicUpsertObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects20260903GdprDelete = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/0-3/gdpr-delete',
    tags: ['Advanced'],
    summary: 'GDPR Delete',
    description:
      "Permanently delete a contact and all associated content to comply with GDPR regulations. This endpoint allows you to specify the contact using the 'idProperty' set to 'email' to identify the contact by their email address. If the email address is not found, it will be added to a blocklist to prevent future use.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(PublicGdprDeleteInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects20260903Merge = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/0-3/merge',
    tags: ['Advanced'],
    summary: 'Merge two deals with same type',
    description: 'Combine two deals of the same type into a single deal.',
    successDescription: 'successful operation',
  })
  .input(PublicMergeInputSchema)
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects20260903Search = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/0-3/search',
    tags: ['Search'],
    summary: 'Search for deals using various filters and criteria to retrieve specific records.',
    description: 'Search for deals using specified criteria and filters.',
    successDescription: 'successful operation',
  })
  .input(PublicObjectSearchRequestSchema)
  .output(CollectionResponseWithTotalSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjects20260903DealId = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/0-3/{dealId}',
    tags: ['Basic'],
    summary: 'Read',
    description:
      'Read an Object identified by `{dealId}`. `{dealId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param.  Control what is returned via the `properties` query param.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      dealId: type('string').and(/.+/),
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

export const deleteCrmObjects20260903DealId = os
  .route({
    method: 'DELETE',
    path: '/crm/objects/2026-09/0-3/{dealId}',
    tags: ['Basic'],
    summary: 'Archive',
    description: 'Move an Object identified by `{dealId}` to the recycling bin.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ dealId: type('string').and(/.+/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmObjects20260903DealId = os
  .route({
    method: 'PATCH',
    path: '/crm/objects/2026-09/0-3/{dealId}',
    tags: ['Basic'],
    summary: 'Update',
    description:
      'Perform a partial update of an Object identified by `{dealId}`or optionally a unique property value as specified by the `idProperty` query param. `{dealId}` refers to the internal object ID by default, and the `idProperty` query param refers to a property whose values are unique for the object. Provided property values will be overwritten. Read-only and non-existent properties will result in an error. Properties values can be cleared by passing an empty string.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      dealId: type('string').and(/.+/),
      'idProperty?': type('string'),
      properties: type({ '[string]': 'string' }).describe(
        'Key value pairs representing the properties of the object.',
      ),
    }),
  )
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjects20260903DealIdAssociationsToObjectType = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/0-3/{dealId}/associations/{toObjectType}',
    tags: ['Basic'],
    summary: 'List associations',
    description:
      'List all associations of a specified object by its type. This endpoint allows you to retrieve associations for a given object, identified by its type and ID, with another object type. The maximum number of associations returned per call is limited to 500.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      dealId: type('string').and(/.+/),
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
        'Create the default association type between two specified object types in the CRM. This endpoint allows you to establish a generic relationship between two objects, identified by their types and IDs, facilitating better data organization and retrieval.',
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
      'Set association labels between two records in your CRM. This endpoint allows you to define relationships between different object types by specifying association labels. It is useful for organizing and managing related records within your CRM system.',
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
      'Delete all associations between two specified records in the CRM. This operation removes the linkage between the objects identified by their respective IDs and types.',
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
