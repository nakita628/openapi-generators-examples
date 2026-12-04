import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const reportRouter = t.router({
  getReportReportStatusReportId: t.procedure.input(v.object({ reportId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportSubscriptionsByDate: t.procedure
    .input(
      v.object({
        requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
        beginDate: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [20190101] }),
        ),
        endDate: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [20190701] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportSubscriptionsByStatus: t.procedure
    .input(
      v.object({
        requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
        status: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportSubscriptionsOrderByDate: t.procedure
    .input(
      v.object({
        requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
        beginDate: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [20190101] }),
        ),
        endDate: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [20190701] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportSubscriptionsScheduled: t.procedure
    .input(
      v.object({
        requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
        beginDate: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [20190101] }),
        ),
        endDate: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [20190701] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportSubscriptionsUpdated: t.procedure
    .input(
      v.object({
        requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
        beginDate: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [20190101] }),
        ),
        endDate: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [20190701] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
