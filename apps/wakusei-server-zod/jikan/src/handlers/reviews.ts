import { os } from '@orpc/server'
import * as z from 'zod'

export const getReviewsAnime = os
  .route({
    method: 'GET',
    path: '/reviews/anime',
    tags: ['reviews'],
    successDescription: 'Returns recent anime reviews',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      preliminary: z.stringbool().exactOptional(),
      spoilers: z.stringbool().exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReviewsManga = os
  .route({
    method: 'GET',
    path: '/reviews/manga',
    tags: ['reviews'],
    successDescription: 'Returns recent manga reviews',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      preliminary: z.stringbool().exactOptional(),
      spoilers: z.stringbool().exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
