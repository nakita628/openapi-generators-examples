import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReportSchema } from '../components'

const t = initTRPC.create()

export const trafficReportRouter = t.router({
  getTrafficReport: t.procedure
    .input(
      z.object({
        dimension: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        metric: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
