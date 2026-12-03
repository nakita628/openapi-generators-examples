import { os } from '@orpc/server'
import * as z from 'zod'
import { ReportWithRowsSchema, ReportsSchema } from '../components'

export const getReportsTenNinetyNine = os
  .route({
    method: 'GET',
    path: '/Reports/TenNinetyNine',
    tags: ['Accounting'],
    summary: 'Retrieve reports for 1099',
    successDescription: 'Success - return response of type Reports',
  })
  .input(z.object({ reportYear: z.string().exactOptional() }))
  .output(ReportsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsAgedPayablesByContact = os
  .route({
    method: 'GET',
    path: '/Reports/AgedPayablesByContact',
    tags: ['Accounting'],
    summary: 'Retrieves report for aged payables by contact',
    successDescription: 'Success - return response of type ReportWithRows',
  })
  .input(
    z.object({
      contactId: z.uuid(),
      date: z.iso.date().exactOptional(),
      fromDate: z.iso.date().exactOptional(),
      toDate: z.iso.date().exactOptional(),
    }),
  )
  .output(ReportWithRowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsAgedReceivablesByContact = os
  .route({
    method: 'GET',
    path: '/Reports/AgedReceivablesByContact',
    tags: ['Accounting'],
    summary: 'Retrieves report for aged receivables by contact',
    successDescription: 'Success - return response of type ReportWithRows',
  })
  .input(
    z.object({
      contactId: z.uuid(),
      date: z.iso.date().exactOptional(),
      fromDate: z.iso.date().exactOptional(),
      toDate: z.iso.date().exactOptional(),
    }),
  )
  .output(ReportWithRowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsBalanceSheet = os
  .route({
    method: 'GET',
    path: '/Reports/BalanceSheet',
    tags: ['Accounting'],
    summary: 'Retrieves report for balancesheet',
    successDescription: 'Success - return response of type ReportWithRows',
  })
  .input(
    z.object({
      date: z.iso.date().exactOptional(),
      periods: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      timeframe: z.enum(['MONTH', 'QUARTER', 'YEAR']).exactOptional(),
      trackingOptionID1: z.string().exactOptional(),
      trackingOptionID2: z.string().exactOptional(),
      standardLayout: z.stringbool().exactOptional(),
      paymentsOnly: z.stringbool().exactOptional(),
    }),
  )
  .output(ReportWithRowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsBankSummary = os
  .route({
    method: 'GET',
    path: '/Reports/BankSummary',
    tags: ['Accounting'],
    summary: 'Retrieves report for bank summary',
    successDescription: 'Success - return response of type ReportWithRows',
  })
  .input(z.object({ fromDate: z.iso.date().exactOptional(), toDate: z.iso.date().exactOptional() }))
  .output(ReportWithRowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsReportID = os
  .route({
    method: 'GET',
    path: '/Reports/{ReportID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific report using a unique ReportID',
    successDescription: 'Success - return response of type ReportWithRows',
  })
  .input(z.object({ ReportID: z.string() }))
  .output(ReportWithRowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsBudgetSummary = os
  .route({
    method: 'GET',
    path: '/Reports/BudgetSummary',
    tags: ['Accounting'],
    summary: 'Retrieves report for budget summary',
    successDescription: 'success- return a Report with Rows object',
  })
  .input(
    z.object({
      date: z.iso.date().exactOptional(),
      periods: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      timeframe: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(ReportWithRowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsExecutiveSummary = os
  .route({
    method: 'GET',
    path: '/Reports/ExecutiveSummary',
    tags: ['Accounting'],
    summary: 'Retrieves report for executive summary',
    successDescription: 'Success - return response of type ReportWithRows',
  })
  .input(z.object({ date: z.iso.date().exactOptional() }))
  .output(ReportWithRowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReports = os
  .route({
    method: 'GET',
    path: '/Reports',
    tags: ['Accounting'],
    summary: 'Retrieves a list of the organistaions unique reports that require a uuid to fetch',
    successDescription: 'Success - return response of type ReportWithRows',
  })
  .output(ReportWithRowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsProfitAndLoss = os
  .route({
    method: 'GET',
    path: '/Reports/ProfitAndLoss',
    tags: ['Accounting'],
    summary: 'Retrieves report for profit and loss',
    successDescription: 'Success - return response of type ReportWithRows',
  })
  .input(
    z.object({
      fromDate: z.iso.date().exactOptional(),
      toDate: z.iso.date().exactOptional(),
      periods: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      timeframe: z.enum(['MONTH', 'QUARTER', 'YEAR']).exactOptional(),
      trackingCategoryID: z.string().exactOptional(),
      trackingCategoryID2: z.string().exactOptional(),
      trackingOptionID: z.string().exactOptional(),
      trackingOptionID2: z.string().exactOptional(),
      standardLayout: z.stringbool().exactOptional(),
      paymentsOnly: z.stringbool().exactOptional(),
    }),
  )
  .output(ReportWithRowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsTrialBalance = os
  .route({
    method: 'GET',
    path: '/Reports/TrialBalance',
    tags: ['Accounting'],
    summary: 'Retrieves report for trial balance',
    successDescription: 'Success - return response of type ReportWithRows',
  })
  .input(
    z.object({ date: z.iso.date().exactOptional(), paymentsOnly: z.stringbool().exactOptional() }),
  )
  .output(ReportWithRowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
