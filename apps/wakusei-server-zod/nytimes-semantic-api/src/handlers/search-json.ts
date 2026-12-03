import { os } from '@orpc/server'
import * as z from 'zod'
import { ConceptRelationSchema } from '../components'

export const getSearchJson = os
  .route({ method: 'GET', path: '/search.json', successDescription: 'An array of Concepts' })
  .input(
    z.object({
      query: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      fields: z
        .enum([
          'all',
          'pages',
          'ticker_symbol',
          'links',
          'taxonomy',
          'combinations',
          'geocodes',
          'article_list',
          'scope_notes',
          'search_api_query',
        ])
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      copyright: z.string().exactOptional(),
      num_results: z.int().exactOptional(),
      results: z.array(ConceptRelationSchema).exactOptional(),
      status: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
