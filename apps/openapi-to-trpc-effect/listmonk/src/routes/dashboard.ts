import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DashboardChartSchema, DashboardCountSchema } from '../components'

const t = initTRPC.create()

export const dashboardRouter = t.router({
  getDashboardCharts: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DashboardChartSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardCounts: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DashboardCountSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
