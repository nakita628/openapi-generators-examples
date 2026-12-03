import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AnalyticsQueryDTOSchema, AnalyticsQueryResultSchema } from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  postAnalytics: t.procedure
    .input(AnalyticsQueryDTOSchema)
    .output(v.array(AnalyticsQueryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
