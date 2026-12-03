import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      CatalogItemId: v.pipe(
        v.string(),
        v.regex(/OR-[A-Z0-9]{7}/),
        v.minCodePoints(1),
        v.maxCodePoints(10),
      ),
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
    v.object({
      NextToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(\d+)##(\S+)$/), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The pagination token.'),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          v.description('The maximum page size.'),
        ),
      ),
      ItemClassFilter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CatalogItemClassSchema),
        ),
      ),
      SupportedStorageFilter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SupportedStorageEnumSchema),
        ),
      ),
      EC2FamilyFilter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(FamilySchema),
        ),
      ),
    }),
  )
  .output(ListCatalogItemsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
