import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CatalogItemClassSchema,
  FamilySchema,
  GetCatalogItemOutputSchema,
  ListCatalogItemsOutputSchema,
  SupportedStorageEnumSchema,
} from '../components'

export const getCatalogItemCatalogItemId = os
  .route({
    method: 'GET',
    path: '/catalog/item/{CatalogItemId}',
    description: 'Gets information about the specified catalog item.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CatalogItemId: z
        .string()
        .regex(/OR-[A-Z0-9]{7}/)
        .min(1)
        .max(10),
    }),
  )
  .output(GetCatalogItemOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogItems = os
  .route({
    method: 'GET',
    path: '/catalog/items',
    description:
      '<p>Lists the items in the catalog.</p> <p>Use filters to return specific results. If you specify multiple filters, the results include only the resources that match all of the specified filters. For a filter where you can specify multiple values, the results include items that match any of the values that you specify for the filter.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z
        .string()
        .regex(/^(\d+)##(\S+)$/)
        .min(1)
        .max(2048)
        .meta({ description: 'The pagination token.' })
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ description: 'The maximum page size.' })
        .exactOptional(),
      ItemClassFilter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CatalogItemClassSchema),
        )
        .exactOptional(),
      SupportedStorageFilter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SupportedStorageEnumSchema),
        )
        .exactOptional(),
      EC2FamilyFilter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(FamilySchema),
        )
        .exactOptional(),
    }),
  )
  .output(ListCatalogItemsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
