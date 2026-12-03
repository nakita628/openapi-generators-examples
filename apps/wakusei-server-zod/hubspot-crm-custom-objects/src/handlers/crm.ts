import { os } from '@orpc/server'
import * as z from 'zod'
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
      z.object({
        fromObjectId: z.string().meta({ examples: [null] }),
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectId: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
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
    z.object({
      objectType: z.string().meta({ examples: [null] }),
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
    z.object({
      objectType: z.string().meta({ examples: [null] }),
      associations: z.array(PublicAssociationsForObjectSchema).meta({ examples: [null] }),
      properties: z
        .record(z.string(), z.string().meta({ examples: [null] }))
        .meta({
          description: 'Key-value pairs for setting properties for the new object.',
          examples: [null],
        }),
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
  .input(
    z.object({
      objectType: z.string().meta({ examples: [null] }),
      inputs: z.array(SimplePublicObjectIdSchema).meta({ examples: [null] }),
    }),
  )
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
    z.object({
      objectType: z.string().meta({ examples: [null] }),
      inputs: z.array(SimplePublicObjectBatchInputForCreateSchema).meta({ examples: [null] }),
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
    z.object({
      objectType: z.string().meta({ examples: [null] }),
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
      inputs: z.array(SimplePublicObjectIdSchema).meta({ examples: [null] }),
      properties: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description: 'Key-value pairs for setting properties for the new object.',
          examples: [null],
        }),
      propertiesWithHistory: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            'Key-value pairs for setting properties for the new object and their histories.',
          examples: [null],
        }),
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
    z.object({
      objectType: z.string().meta({ examples: [null] }),
      inputs: z.array(SimplePublicObjectBatchInputSchema).meta({ examples: [null] }),
    }),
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
    z.object({
      objectType: z.string().meta({ examples: [null] }),
      inputs: z.array(SimplePublicObjectBatchInputUpsertSchema).meta({ examples: [null] }),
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
    z.object({
      objectType: z.string().meta({ examples: [null] }),
      objectIdToMerge: z
        .string()
        .meta({
          description: 'The ID of the object that will be merged into the primary object.',
          examples: [null],
        }),
      primaryObjectId: z
        .string()
        .meta({
          description: 'The ID of the primary object into which another object will be merged.',
          examples: [null],
        }),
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
    z.object({
      objectType: z.string().meta({ examples: [null] }),
      after: z
        .string()
        .meta({
          description: 'A paging cursor token for retrieving subsequent pages.',
          examples: [null],
        }),
      filterGroups: z
        .array(FilterGroupSchema)
        .meta({
          description: 'Up to 6 groups of filters defining additional query criteria.',
          examples: [null],
        }),
      limit: z
        .int32()
        .meta({
          description: 'The maximum results to return, up to 200 objects.',
          examples: [null],
        }),
      properties: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description: 'A list of property names to include in the response.',
          examples: [null],
        }),
      query: z
        .string()
        .meta({ description: 'The search query string, up to 3000 characters.', examples: [null] })
        .exactOptional(),
      sorts: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description: 'Specifies sorting order based on object properties.',
          examples: [null],
        }),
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
    z.object({
      objectId: z.string().meta({ examples: [null] }),
      objectType: z.string().meta({ examples: [null] }),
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
  .input(
    z.object({
      objectId: z.string().meta({ examples: [null] }),
      objectType: z.string().meta({ examples: [null] }),
    }),
  )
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
    z.object({
      objectId: z.string().meta({ examples: [null] }),
      objectType: z.string().meta({ examples: [null] }),
      idProperty: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      properties: z
        .record(z.string(), z.string().meta({ examples: [null] }))
        .meta({
          description: 'Key value pairs representing the properties of the object.',
          examples: [null],
        }),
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
