import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BatchResponseSimplePublicObjectSchema,
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  SimplePublicObjectIdSchema,
  SimplePublicObjectWithAssociationsSchema,
} from '../components'

export const getCrmObjects202609ObjectType = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/{objectType}',
    tags: ['Basic'],
    summary: 'Retrieve price book items',
    description:
      'Retrieve a page of CRM objects of a specified type. You can control the data returned by specifying properties, associations, and whether to include archived records. This endpoint is useful for fetching a list of objects with specific attributes or associations.',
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

export const postCrmObjects202609ObjectTypeBatchRead = os
  .route({
    method: 'POST',
    path: '/crm/objects/2026-09/{objectType}/batch/read',
    tags: ['Batch'],
    summary: 'Retrieve a batch of price book items',
    description:
      'Retrieve a batch of CRM objects by their internal IDs or unique property values. This endpoint is useful for fetching multiple objects in a single request, allowing for efficient data retrieval. You can specify whether to include archived objects in the results.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'idProperty?': type('string').describe(
        'A string representing the name of a property whose values are unique for this object type. This property is used to identify objects uniquely.',
      ),
      inputs: type(SimplePublicObjectIdSchema)
        .array()
        .describe(
          "An array of SimplePublicObjectId objects, each containing an 'id' field that specifies the internal ID of an object to be read.",
        ),
      properties: type('string[]').describe(
        'An array of strings representing the properties to be returned for each object. If a specified property is not present on the requested object(s), it will be ignored.',
      ),
      propertiesWithHistory: type('string[]').describe(
        'An array of strings representing the properties to be returned along with their history of previous values. If a specified property is not present on the requested object(s), it will be ignored.',
      ),
    }),
  )
  .output(BatchResponseSimplePublicObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjects202609ObjectTypeObjectId = os
  .route({
    method: 'GET',
    path: '/crm/objects/2026-09/{objectType}/{objectId}',
    tags: ['Basic'],
    summary: 'Retrieve a price book item',
    description:
      'Read an Object identified by `{objectId}`. `{objectId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param. Control what is returned via the `properties` query param.',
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
