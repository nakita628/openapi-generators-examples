import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MovieSchema } from '../components'

const t = initTRPC.create()

export const reviewsRouter = t.router({
  getReviewsSearchJson: t.procedure
    .input(
      v.object({
        query: v.optional(v.string()),
        'critics-pick': v.optional(v.picklist(['Y', 'N'])),
        reviewer: v.optional(v.string()),
        'publication-date': v.optional(v.string()),
        'opening-date': v.optional(v.string()),
        offset: v.optional(v.pipe(v.number(), v.integer()), 20),
        order: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(MovieSchema),
          status: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewsResourceTypeJson: t.procedure
    .input(
      v.object({
        'resource-type': v.picklist(['all', 'picks']),
        offset: v.optional(v.pipe(v.number(), v.integer()), 20),
        order: v.optional(
          v.picklist(['by-title', 'by-publication-date', 'by-opening-date']),
          'by-publication-date',
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(MovieSchema),
          status: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
