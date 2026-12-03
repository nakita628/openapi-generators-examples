import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArticleSchema } from '../components'

const t = initTRPC.create()

export const contentRouter = t.router({
  getContentSourceSectionJson: t.procedure
    .input(
      v.object({
        source: v.picklist(['all', 'nyt', 'iht']),
        section: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer()), 20),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(ArticleSchema),
          status: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSourceSectionTimePeriodJson: t.procedure
    .input(
      v.object({
        source: v.picklist(['all', 'nyt', 'iht']),
        section: v.string(),
        'time-period': v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 20),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(ArticleSchema),
          status: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
