import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const reviewsFormatRouter = t.router({
  getReviewsFormat: t.procedure
    .input(
      v.object({
        format: v.picklist(['json', 'jsonp']),
        isbn: v.optional(v.pipe(v.number(), v.integer())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
