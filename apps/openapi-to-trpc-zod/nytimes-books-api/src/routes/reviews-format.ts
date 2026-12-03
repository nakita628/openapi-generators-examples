import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const reviewsFormatRouter = t.router({
  getReviewsFormat: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'jsonp']),
        isbn: z.int().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
