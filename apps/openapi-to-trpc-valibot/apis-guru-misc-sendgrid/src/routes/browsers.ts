import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AdvancedStatsClicksSchema } from '../components'

const t = initTRPC.create()

export const browsersRouter = t.router({
  getBrowsersStats: t.procedure
    .input(
      v.object({
        browsers: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
        start_date: v.string(),
        end_date: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            date: v.pipe(v.string(), v.description('The date that the statistics were gathered.')),
            stats: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    metrics: AdvancedStatsClicksSchema,
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the specific segmentation.'),
                    ),
                    type: v.pipe(v.string(), v.description('The type of segmentation.')),
                  }),
                ),
              ),
              v.description('The list of statistics.'),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
