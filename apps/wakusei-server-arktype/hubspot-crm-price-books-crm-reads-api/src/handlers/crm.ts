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
    summary: 'Retrieve price books',
    description:
      'Read a page of objects of a specified type in your HubSpot account. You can control the data returned by specifying properties, associations, and whether to include archived records. This endpoint supports pagination through the use of a cursor token.',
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
    summary: 'Retrieve a batch of price books',
    description:
      "Retrieve a batch of CRM objects by their internal IDs or unique property values. This endpoint allows you to specify the properties and their history to be included in the response. It is useful for efficiently fetching multiple objects' data in a single request.",
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'idProperty?': type('string').describe(
        'A string representing the name of a property whose values are unique for this object type.',
      ),
      inputs: type(SimplePublicObjectIdSchema)
        .array()
        .describe(
          'An array of SimplePublicObjectId objects, each containing an ID of a CRM object to be read.',
        ),
      properties: type('string[]').describe(
        'An array of strings representing the properties to be returned in the response. If any specified properties are not present on the requested objects, they will be ignored.',
      ),
      propertiesWithHistory: type('string[]').describe(
        'An array of strings representing the properties to be returned along with their history of previous values. If any specified properties are not present on the requested objects, they will be ignored. Using this parameter may reduce the maximum number of objects that can be read in a single request.',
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
    summary: 'Retrieve a price book',
    description:
      'Read an object identified by `{objectId}`. By default, `{objectId}` refers to the internal object ID, but you can specify any unique property value using the `idProperty` query parameter. Use the `properties` query parameter to control which properties are returned in the response.',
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
