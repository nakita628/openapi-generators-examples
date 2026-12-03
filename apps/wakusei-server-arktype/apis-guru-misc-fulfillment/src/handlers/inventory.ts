import { os } from '@orpc/server'
import { type } from 'arktype'

export const getInventory = os
  .route({
    method: 'GET',
    path: '/inventory',
    tags: ['Inventory'],
    summary: 'List of Item Inventories',
    description:
      'Retrieve inventory for one or more items. This API requires elevated permissions, please speak to your success manager.',
    successDescription: 'Found Inventory',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'merchantIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      ),
      'warehouseIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      ),
      'externalSkuNames?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(
    type({
      'data?': type(
        type({
          'item?': type({
            'id?': type('number.integer').describe('FDC ID for this Item'),
            'skuReference?': type('string').describe('Sku reference name for this item'),
          }).describe('Item this inventory data is based on'),
          'merchant?': type({
            'name?': type('string').describe('Merchants name for this item'),
          }).describe('Merchant that owns this item'),
          'quantity?': type({
            'total?': type({
              'availableToPromise?': type('number.integer').describe(
                'Number of items that are available to be used in an order',
              ),
            }),
          }),
        }),
      ).array(),
      'meta?': type({
        'pagination?': type({
          'count?': type('number.integer').describe(
            'Count of records returned in response, this will be equal to or less then the limit parameter',
          ),
          'currentPage?': type('number.integer').describe(
            'Current page of the response, this will match the page parameter',
          ),
          'total?': type('number.integer').describe('Total number of records available to request'),
          'totalPages?': type('number.integer').describe(
            'Total number of pages available to request',
          ),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
