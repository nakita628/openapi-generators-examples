import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReportWithRowsSchema, ReportsSchema } from '../components'

const t = initTRPC.create()

export const ReportsRouter = t.router({
  getReportsTenNinetyNine: t.procedure
    .input(z.object({ reportYear: z.string().exactOptional() }))
    .output(ReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsAgedPayablesByContact: t.procedure
    .input(
      z.object({
        contactId: z.uuid(),
        date: z.iso.date().exactOptional(),
        fromDate: z.iso.date().exactOptional(),
        toDate: z.iso.date().exactOptional(),
      }),
    )
    .output(ReportWithRowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsAgedReceivablesByContact: t.procedure
    .input(
      z.object({
        contactId: z.uuid(),
        date: z.iso.date().exactOptional(),
        fromDate: z.iso.date().exactOptional(),
        toDate: z.iso.date().exactOptional(),
      }),
    )
    .output(ReportWithRowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsBalanceSheet: t.procedure
    .input(
      z.object({
        date: z.iso.date().exactOptional(),
        periods: z.int().exactOptional(),
        timeframe: z.enum(['MONTH', 'QUARTER', 'YEAR']).exactOptional(),
        trackingOptionID1: z.string().exactOptional(),
        trackingOptionID2: z.string().exactOptional(),
        standardLayout: z.boolean().exactOptional(),
        paymentsOnly: z.boolean().exactOptional(),
      }),
    )
    .output(ReportWithRowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsBankSummary: t.procedure
    .input(
      z.object({ fromDate: z.iso.date().exactOptional(), toDate: z.iso.date().exactOptional() }),
    )
    .output(ReportWithRowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsReportID: t.procedure
    .input(z.object({ ReportID: z.string() }))
    .output(ReportWithRowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsBudgetSummary: t.procedure
    .input(
      z.object({
        date: z.iso.date().exactOptional(),
        periods: z.int().exactOptional(),
        timeframe: z.int().exactOptional(),
      }),
    )
    .output(ReportWithRowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsExecutiveSummary: t.procedure
    .input(z.object({ date: z.iso.date().exactOptional() }))
    .output(ReportWithRowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReports: t.procedure.output(ReportWithRowsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportsProfitAndLoss: t.procedure
    .input(
      z.object({
        fromDate: z.iso.date().exactOptional(),
        toDate: z.iso.date().exactOptional(),
        periods: z.int().exactOptional(),
        timeframe: z.enum(['MONTH', 'QUARTER', 'YEAR']).exactOptional(),
        trackingCategoryID: z.string().exactOptional(),
        trackingCategoryID2: z.string().exactOptional(),
        trackingOptionID: z.string().exactOptional(),
        trackingOptionID2: z.string().exactOptional(),
        standardLayout: z.boolean().exactOptional(),
        paymentsOnly: z.boolean().exactOptional(),
      }),
    )
    .output(ReportWithRowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsTrialBalance: t.procedure
    .input(
      z.object({ date: z.iso.date().exactOptional(), paymentsOnly: z.boolean().exactOptional() }),
    )
    .output(ReportWithRowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
