import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BatchResponseSimplePublicObjectSchema,
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  SimplePublicObjectIdSchema,
  SimplePublicObjectWithAssociationsSchema,
} from './components'

export const contract = {
  getCrmObjects202609ObjectType: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema),
  postCrmObjects202609ObjectTypeBatchRead: oc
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
              'A string representing the name of a property whose values are unique for this object type. This property is used to identify objects uniquely.',
            examples: [null],
          })
          .exactOptional(),
        inputs: z
          .array(SimplePublicObjectIdSchema)
          .meta({
            description:
              "An array of SimplePublicObjectId objects, each containing an 'id' field that specifies the internal ID of an object to be read.",
            examples: [null],
          }),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings representing the properties to be returned for each object. If a specified property is not present on the requested object(s), it will be ignored.',
            examples: [null],
          }),
        propertiesWithHistory: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings representing the properties to be returned along with their history of previous values. If a specified property is not present on the requested object(s), it will be ignored.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema),
  getCrmObjects202609ObjectTypeObjectId: oc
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
    .output(SimplePublicObjectWithAssociationsSchema),
}
