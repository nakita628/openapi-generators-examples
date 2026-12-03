import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListFleetMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const fleetMetricsRouter = t.router({
  getFleetMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFleetMetricsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
