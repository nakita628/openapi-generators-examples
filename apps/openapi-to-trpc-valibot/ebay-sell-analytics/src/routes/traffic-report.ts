import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ReportSchema } from '../components'

const t = initTRPC.create()

export const trafficReportRouter = t.router({
  getTrafficReport: t.procedure
    .input(
      v.partial(
        v.object({
          dimension: v.string(),
          filter: v.string(),
          metric: v.string(),
          sort: v.string(),
        }),
      ),
    )
    .output(ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
