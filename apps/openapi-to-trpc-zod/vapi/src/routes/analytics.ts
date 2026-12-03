import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AnalyticsQueryDTOSchema, AnalyticsQueryResultSchema } from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  postAnalytics: t.procedure
    .input(AnalyticsQueryDTOSchema)
    .output(z.array(AnalyticsQueryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
