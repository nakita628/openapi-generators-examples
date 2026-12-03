import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      CatalogItemId: type('string')
        .and(/OR-[A-Z0-9]{7}/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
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
    type({
      'NextToken?': type('string')
        .and(/^(\d+)##(\S+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The pagination token.'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('The maximum page size.'),
      'ItemClassFilter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CatalogItemClassSchema).array(),
      ),
      'SupportedStorageFilter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SupportedStorageEnumSchema).array(),
      ),
      'EC2FamilyFilter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FamilySchema).array(),
      ),
    }),
  )
  .output(ListCatalogItemsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
