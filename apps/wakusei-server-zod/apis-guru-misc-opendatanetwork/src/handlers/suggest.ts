import { os } from '@orpc/server'
import * as z from 'zod'

export const getSuggestV1Type = os
  .route({ method: 'GET', path: '/suggest/v1/{type}', summary: 'Get suggestions' })
  .input(
    z.object({
      type: z.enum(['entity', 'category', 'publisher', 'dataset', 'question']),
      query: z.string(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(5)
        .exactOptional(),
      variable_id: z.string().exactOptional(),
      app_token: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
