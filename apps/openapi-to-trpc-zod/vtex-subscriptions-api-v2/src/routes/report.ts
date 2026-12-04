import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const reportRouter = t.router({
  getReportReportStatusReportId: t.procedure.input(z.object({ reportId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportSubscriptionsByDate: t.procedure
    .input(
      z.object({
        requesterEmail: z.string().meta({ examples: ['user@vtex.com.br'] }),
        beginDate: z.int32().meta({ examples: [20190101] }),
        endDate: z.int32().meta({ examples: [20190701] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportSubscriptionsByStatus: t.procedure
    .input(
      z.object({
        requesterEmail: z.string().meta({ examples: ['user@vtex.com.br'] }),
        status: z.int32().meta({ examples: [1] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportSubscriptionsOrderByDate: t.procedure
    .input(
      z.object({
        requesterEmail: z.string().meta({ examples: ['user@vtex.com.br'] }),
        beginDate: z.int32().meta({ examples: [20190101] }),
        endDate: z.int32().meta({ examples: [20190701] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportSubscriptionsScheduled: t.procedure
    .input(
      z.object({
        requesterEmail: z.string().meta({ examples: ['user@vtex.com.br'] }),
        beginDate: z.int32().meta({ examples: [20190101] }),
        endDate: z.int32().meta({ examples: [20190701] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportSubscriptionsUpdated: t.procedure
    .input(
      z.object({
        requesterEmail: z.string().meta({ examples: ['user@vtex.com.br'] }),
        beginDate: z.int32().meta({ examples: [20190101] }),
        endDate: z.int32().meta({ examples: [20190701] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
