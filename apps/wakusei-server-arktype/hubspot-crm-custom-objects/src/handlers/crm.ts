import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BatchResponsePublicDefaultAssociationSchema,
  BatchResponseSimplePublicObjectSchema,
  BatchResponseSimplePublicUpsertObjectSchema,
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  CollectionResponseWithTotalSimplePublicObjectSchema,
  FilterGroupSchema,
  LabelsBetweenObjectPairSchema,
  PublicAssociationsForObjectSchema,
  SimplePublicObjectBatchInputForCreateSchema,
  SimplePublicObjectBatchInputSchema,
  SimplePublicObjectBatchInputUpsertSchema,
  SimplePublicObjectIdSchema,
  SimplePublicObjectSchema,
  SimplePublicObjectWithAssociationsSchema,
} from '../components'

export const putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId =
  os
    .route({
      method: 'PUT',
      path: '/crm/objects/2026-09/{fromObjectType}/{fromObjectId}/associations/default/{toObjectType}/{toObjectId}',
      tags: ['Batch'],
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

export const getCrmObjects202609ObjectType = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/{objectType}',
    tags: ['Basic'],
    summary: 'List',
    description:
      'Read a page of objects. Control what is returned via the `properties` query param.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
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

export const postCrmObjects202609ObjectType = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/{objectType}',
    tags: ['Basic'],
    summary: 'Create',
    description:
      'Create a CRM object with the given properties and return a copy of the object, including the ID. Documentation and examples for creating standard objects is provided.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      associations: type(PublicAssociationsForObjectSchema).array(),
      properties: type({ '[string]': 'string' }).describe(
        'Key-value pairs for setting properties for the new object.',
      ),
    }),
  )
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609ObjectTypeBatchArchive = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/{objectType}/batch/archive',
    tags: ['Batch'],
    summary: 'Archive a batch of objects by ID',
    description:
      'Archive a batch of objects by their unique IDs. This operation moves the specified objects to the recycling bin, effectively marking them as archived.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ objectType: type('string'), inputs: type(SimplePublicObjectIdSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609ObjectTypeBatchCreate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/{objectType}/batch/create',
    tags: ['Batch'],
    summary: 'Create a batch of objects',
    description:
      'Create multiple CRM objects in a single request by specifying the object type and providing the necessary properties and associations for each object.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      inputs: type(SimplePublicObjectBatchInputForCreateSchema).array(),
    }),
  )
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609ObjectTypeBatchRead = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/{objectType}/batch/read',
    tags: ['Batch'],
    summary: 'Read a batch of objects by internal ID, or unique property values',
    description:
      'Retrieve records by record ID or include the `idProperty` parameter to retrieve records by a custom unique value property. ',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'idProperty?': type('string').describe(
        'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
      ),
      inputs: type(SimplePublicObjectIdSchema).array(),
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

export const postCrmObjects202609ObjectTypeBatchUpdate = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/{objectType}/batch/update',
    tags: ['Batch'],
    summary: 'Update a batch of objects by internal ID, or unique property values',
    description:
      'Update a batch of CRM objects by their internal IDs or unique property values, allowing for efficient modifications of multiple records in a single request.',
    successDescription: 'successful operation',
  })
  .input(
    type({ objectType: type('string'), inputs: type(SimplePublicObjectBatchInputSchema).array() }),
  )
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609ObjectTypeBatchUpsert = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/{objectType}/batch/upsert',
    tags: ['Batch'],
    summary: 'Create or update a batch of objects by unique property values',
    description:
      'Create or update records identified by a unique property value as specified by the `idProperty` query param. `idProperty` query param refers to a property whose values are unique for the object.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      inputs: type(SimplePublicObjectBatchInputUpsertSchema).array(),
    }),
  )
  .output(BatchResponseSimplePublicUpsertObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609ObjectTypeMerge = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/{objectType}/merge',
    tags: ['Advanced'],
    summary: 'Merge two objects with same type',
    description:
      'Merge two CRM objects of the same type by specifying one as the primary object and the other as the object to be merged into it.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      objectIdToMerge: type('string').describe(
        'The ID of the object that will be merged into the primary object.',
      ),
      primaryObjectId: type('string').describe(
        'The ID of the primary object into which another object will be merged.',
      ),
    }),
  )
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjects202609ObjectTypeSearch = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/{objectType}/search',
    tags: ['Search'],
    summary: 'Search for CRM objects of a specified type.',
    description:
      'Execute a search query to find CRM objects of a given type, using specified filters and properties. The search can be customized with filters, sorting, and pagination options.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      after: type('string').describe('A paging cursor token for retrieving subsequent pages.'),
      filterGroups: type(FilterGroupSchema)
        .array()
        .describe('Up to 6 groups of filters defining additional query criteria.'),
      limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The maximum results to return, up to 200 objects.',
      ),
      properties: type('string[]').describe('A list of property names to include in the response.'),
      'query?': type('string').describe('The search query string, up to 3000 characters.'),
      sorts: type('string[]').describe('Specifies sorting order based on object properties.'),
    }),
  )
  .output(CollectionResponseWithTotalSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjects202609ObjectTypeObjectId = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/{objectType}/{objectId}',
    tags: ['Basic'],
    summary: 'Read',
    description:
      'Read an Object identified by `{objectId}`. `{objectId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param.  Control what is returned via the `properties` query param.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectId: type('string'),
      objectType: type('string'),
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

export const deleteCrmObjects202609ObjectTypeObjectId = os
  .route({
    method: 'DELETE',
    path: '/crm/objects/2026-09/{objectType}/{objectId}',
    tags: ['Basic'],
    summary: 'Archive',
    description: 'Move an Object identified by `{objectId}` to the recycling bin.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ objectId: type('string'), objectType: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmObjects202609ObjectTypeObjectId = os
  .route({
    method: 'PATCH',
    path: '/crm/objects/2026-09/{objectType}/{objectId}',
    tags: ['Basic'],
    summary: 'Update',
    description:
      'Perform a partial update of an Object identified by `{objectId}`or optionally a unique property value as specified by the `idProperty` query param. `{objectId}` refers to the internal object ID by default, and the `idProperty` query param refers to a property whose values are unique for the object. Provided property values will be overwritten. Read-only and non-existent properties will result in an error. Properties values can be cleared by passing an empty string.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectId: type('string'),
      objectType: type('string'),
      'idProperty?': type('string'),
      properties: type({ '[string]': 'string' }).describe(
        'Key value pairs representing the properties of the object.',
      ),
    }),
  )
  .output(SimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId = os
  .route({
    method: 'PUT',
    path: '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
    tags: ['Basic'],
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
