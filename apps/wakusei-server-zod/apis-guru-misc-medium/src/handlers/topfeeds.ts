import { os } from '@orpc/server'
import * as z from 'zod'

export const getTopfeedsTagMode = os
  .route({
    method: 'GET',
    path: '/topfeeds/{tag}/{mode}',
    tags: ['Misc'],
    summary: 'Get Topfeeds',
    description: 'Returns a list of `article_ids` (length: 25) for the given `tag` and `mode`.\n',
  })
  .input(
    z.object({
      tag: z.string().meta({ examples: ['artificial-intelligence'] }),
      mode: z.string().meta({ examples: ['new'] }),
      after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .meta({ examples: [10] })
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(25)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      topfeeds: z.array(z.string().meta({ examples: ['b2076afc4930'] })).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
