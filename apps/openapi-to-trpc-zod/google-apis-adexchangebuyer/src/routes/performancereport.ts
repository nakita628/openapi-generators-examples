import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PerformanceReportListSchema } from '../components'

const t = initTRPC.create()

export const performancereportRouter = t.router({
  getPerformancereport: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        endDateTime: z.string(),
        startDateTime: z.string(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(PerformanceReportListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
