import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AdsenseReportsGenerateResponseSchema, SavedReportsSchema } from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReports: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        startDate: v.string(),
        endDate: v.string(),
        accountId: v.optional(v.array(v.string())),
        currency: v.optional(v.string()),
        dimension: v.optional(v.array(v.string())),
        filter: v.optional(v.array(v.string())),
        locale: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(50000))),
        metric: v.optional(v.array(v.string())),
        sort: v.optional(v.array(v.string())),
        startIndex: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5000))),
        useTimezoneReporting: v.optional(v.boolean()),
      }),
    )
    .output(AdsenseReportsGenerateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsSaved: t.procedure
    .input(
      v.partial(
        v.object({
          alt: v.picklist(['csv', 'json']),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          userIp: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          pageToken: v.string(),
        }),
      ),
    )
    .output(SavedReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsSavedReportId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        savedReportId: v.string(),
        locale: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(50000))),
        startIndex: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5000))),
      }),
    )
    .output(AdsenseReportsGenerateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
