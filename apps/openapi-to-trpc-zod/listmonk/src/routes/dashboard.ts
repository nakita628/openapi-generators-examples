import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DashboardChartSchema, DashboardCountSchema } from '../components'

const t = initTRPC.create()

export const dashboardRouter = t.router({
  getDashboardCharts: t.procedure
    .output(z.object({ data: DashboardChartSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardCounts: t.procedure
    .output(z.object({ data: DashboardCountSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
