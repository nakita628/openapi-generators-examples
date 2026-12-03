import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CategoryStatsSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 50),
        category: v.optional(v.string()),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(
      v.array(
        v.object({
          category: v.pipe(
            v.string(),
            v.description('A category used to group emails by broad topic.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesStats: t.procedure
    .input(
      v.object({
        start_date: v.string(),
        end_date: v.optional(v.string()),
        categories: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(500)), 500),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
      }),
    )
    .output(v.array(CategoryStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesStatsSums: t.procedure
    .input(
      v.object({
        sort_by_metric: v.optional(v.string(), 'delivered'),
        sort_by_direction: v.optional(v.picklist(['desc', 'asc']), 'desc'),
        start_date: v.string(),
        end_date: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 5),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
      }),
    )
    .output(CategoryStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
