import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MessagingProfileHighLevelMetricsSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const messagingProfileMetricsRouter = t.router({
  getMessagingProfileMetrics: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        time_frame: v.optional(v.picklist(['1h', '3h', '24h', '3d', '7d', '30d']), '24h'),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(MessagingProfileHighLevelMetricsSchema),
          meta: PaginationMetaSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
