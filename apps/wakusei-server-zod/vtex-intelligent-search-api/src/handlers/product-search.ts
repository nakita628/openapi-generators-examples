import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      facets: z.string().nullable().default('/'),
      query: z.string().exactOptional(),
      simulationBehavior: z
        .enum(['default', 'skip', 'only1P'])
        .nullable()
        .default('default')
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable()
            .default(24),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable()
            .default(1),
        )
        .exactOptional(),
      sort: z
        .enum([
          'price:desc',
          'price:asc',
          'orders:desc',
          'name:desc',
          'name:asc',
          'release:desc',
          'discount:desc',
        ])
        .nullable()
        .exactOptional(),
      locale: z.string().nullable().exactOptional(),
      hideUnavailableItems: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(ProductSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
