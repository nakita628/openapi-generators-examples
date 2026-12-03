import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const dbaasServiceMetricsRouter = t.router({
  postDbaasServiceMetricsServiceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': Schema.String,
          period: Schema.optionalKey(
            Schema.Literals(['hour', 'week', 'year', 'month', 'day']).annotate({
              description: 'Metrics time period (default: hour)',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ metrics: Schema.optionalKey(Schema.Struct({})) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
