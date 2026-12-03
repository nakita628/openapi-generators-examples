import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PerformanceReportListSchema } from '../components'

const t = initTRPC.create()

export const performancereportRouter = t.router({
  getPerformancereport: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountId: v.string(),
        endDateTime: v.string(),
        startDateTime: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(PerformanceReportListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
