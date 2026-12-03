import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DashboardChartSchema, DashboardCountSchema } from '../components'

const t = initTRPC.create()

export const dashboardRouter = t.router({
  getDashboardCharts: t.procedure
    .output(v.partial(v.object({ data: DashboardChartSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardCounts: t.procedure
    .output(v.partial(v.object({ data: DashboardCountSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
