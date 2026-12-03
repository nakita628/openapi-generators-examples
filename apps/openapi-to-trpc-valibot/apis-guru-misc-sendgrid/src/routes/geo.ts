import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AdvancedStatsClicksOpensSchema } from '../components'

const t = initTRPC.create()

export const geoRouter = t.router({
  getGeoStats: t.procedure
    .input(
      v.object({
        country: v.optional(v.picklist(['US', 'CA'])),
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
                    metrics: AdvancedStatsClicksOpensSchema,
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
