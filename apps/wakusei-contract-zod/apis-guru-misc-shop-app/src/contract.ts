import { oc } from '@orpc/contract'
import * as z from 'zod'
import { SearchResponseSchema } from './components'

export const contract = {
  getOpenaiDetails: oc
    .route({
      method: 'GET',
      path: '/openai/details',
      summary: 'Return more details about a list of products.',
    })
    .input(z.object({ ids: z.string() }))
    .output(SearchResponseSchema),
  getOpenaiSearch: oc
    .route({ method: 'GET', path: '/openai/search', summary: 'Search for products' })
    .input(
      z.object({
        query: z.string().exactOptional(),
        price_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        similar_to_id: z.string().exactOptional(),
        num_results: z.string().exactOptional(),
      }),
    )
    .output(SearchResponseSchema),
}
