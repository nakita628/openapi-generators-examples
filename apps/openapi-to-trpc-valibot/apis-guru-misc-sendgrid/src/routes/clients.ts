import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AdvancedStatsOpensSchema } from '../components'

const t = initTRPC.create()

export const clientsRouter = t.router({
  getClientsStats: t.procedure
    .input(
      v.object({
        start_date: v.string(),
        end_date: v.optional(v.string()),
        aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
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
                    metrics: AdvancedStatsOpensSchema,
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
  getClientsClientTypeStats: t.procedure
    .input(
      v.object({
        client_type: v.picklist(['phone', 'tablet', 'webmail', 'desktop']),
        start_date: v.string(),
        end_date: v.optional(v.string()),
        aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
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
                    metrics: AdvancedStatsOpensSchema,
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
