import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  CollectionResponseWithTotalSimplePublicObjectSchema,
  FilterGroupSchema,
  SimplePublicObjectWithAssociationsSchema,
} from './components'

export const contract = {
  getCrmObjects202609ObjectType: oc
    .route({
      method: 'GET',
      path: '/crm/objects/2026-09/{objectType}',
      tags: ['Basic'],
      summary: 'Retrieve forecasts',
      description: 'Retrieve all forecasts.',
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
  postCrmObjects202609ObjectTypeSearch: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}/search',
      tags: ['Search'],
      summary: 'Search for forecasts',
      description:
        'Search for existing forecasts in your HubSpot account. This endpoint allows you to filter and sort objects based on various criteria, providing a flexible way to retrieve specific data. It is useful for finding objects that match certain properties or conditions.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({
            description:
              'A string used as a paging cursor token to retrieve results after a specific point.',
            examples: [null],
          }),
        filterGroups: z
          .array(FilterGroupSchema)
          .meta({
            description:
              'An array of filter groups to apply to the search. Each filter group contains multiple filters that define the search criteria.',
            examples: [null],
          }),
        limit: z
          .int32()
          .meta({
            description: 'An integer specifying the maximum number of results to return.',
            examples: [null],
          }),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings specifying which properties of the objects should be returned in the search results.',
            examples: [null],
          }),
        query: z
          .string()
          .meta({
            description: 'A string representing the search query to be applied.',
            examples: [null],
          })
          .exactOptional(),
        sorts: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description: 'An array of strings indicating the sorting order of the search results.',
            examples: [null],
          }),
      }),
    )
    .output(CollectionResponseWithTotalSimplePublicObjectSchema),
  getCrmObjects202609ObjectTypeObjectId: oc
    .route({
      method: 'GET',
      path: '/crm/objects/2026-09/{objectType}/{objectId}',
      tags: ['Basic'],
      summary: 'Retrieve a forecast',
      description: 'Retrieve an individual forecast.',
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
