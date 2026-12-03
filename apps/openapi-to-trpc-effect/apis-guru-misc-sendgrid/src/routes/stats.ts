import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StatsAdvancedGlobalStatsSchema } from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          aggregated_by: Schema.optionalKey(Schema.Literals(['day', 'week', 'month'])),
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            date: Schema.String.annotate({ description: 'The date the stats were gathered.' }),
            stats: Schema.Array(
              Schema.Struct({ metrics: Schema.optionalKey(StatsAdvancedGlobalStatsSchema) }),
            ).annotate({ description: 'The individual email activity stats.' }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
