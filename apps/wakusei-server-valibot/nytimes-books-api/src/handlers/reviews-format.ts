import { os } from '@orpc/server'
import * as v from 'valibot'

export const getReviewsFormat = os
  .route({ method: 'GET', path: '/reviews.{format}', summary: 'Reviews' })
  .input(
    v.object({
      format: v.picklist(['json', 'jsonp']),
      isbn: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      title: v.optional(v.string()),
      author: v.optional(v.string()),
      'api-key': v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        copyright: v.string(),
        num_results: v.pipe(v.number(), v.integer()),
        results: v.array(
          v.partial(
            v.object({
              book_author: v.string(),
              book_title: v.string(),
              byline: v.string(),
              isbn13: v.array(v.string()),
              publication_dt: v.string(),
              summary: v.string(),
              url: v.string(),
            }),
          ),
        ),
        status: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
