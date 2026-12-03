import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductSearchSchema } from '../components'

export const getProductSearchFacets = os
  .route({
    method: 'GET',
    path: '/product_search/{facets}',
    tags: ['Product List Page'],
    summary: 'Get list of products for a query',
    description: 'Lists the products for a given query.',
    successDescription: 'List of products for the given query.',
  })
  .input(
    type({
      facets: type('string | null'),
      'query?': type('string'),
      'simulationBehavior?': type("'default' | 'skip' | 'only1P' | null"),
      'count?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'page?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'sort?': type(
        "'price:desc' | 'price:asc' | 'orders:desc' | 'name:desc' | 'name:asc' | 'release:desc' | 'discount:desc' | null",
      ),
      'locale?': type('string | null'),
      'hideUnavailableItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(ProductSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
