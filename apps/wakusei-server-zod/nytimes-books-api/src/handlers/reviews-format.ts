import { os } from '@orpc/server'
import * as z from 'zod'

export const getReviewsFormat = os
  .route({ method: 'GET', path: '/reviews.{format}', summary: 'Reviews' })
  .input(
    z.object({
      format: z.enum(['json', 'jsonp']),
      isbn: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      title: z.string().exactOptional(),
      author: z.string().exactOptional(),
      'api-key': z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      copyright: z.string().exactOptional(),
      num_results: z.int().exactOptional(),
      results: z
        .array(
          z.object({
            book_author: z.string().exactOptional(),
            book_title: z.string().exactOptional(),
            byline: z.string().exactOptional(),
            isbn13: z.array(z.string()).exactOptional(),
            publication_dt: z.string().exactOptional(),
            summary: z.string().exactOptional(),
            url: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      status: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
