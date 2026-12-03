import { os } from '@orpc/server'
import { type } from 'arktype'
import { ReportWithRowsSchema, ReportsSchema } from '../components'

export const getReportsTenNinetyNine = os
  .route({
    method: 'GET',
    path: '/Reports/TenNinetyNine',
    tags: ['Accounting'],
    summary: 'Retrieve reports for 1099',
    successDescription: 'Success - return response of type Reports',
  })
  .input(type({ 'reportYear?': type('string') }))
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
    type({
      contactId: type('string.uuid'),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'toDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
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
    type({
      contactId: type('string.uuid'),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'toDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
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
    type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'periods?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeframe?': type("'MONTH' | 'QUARTER' | 'YEAR'"),
      'trackingOptionID1?': type('string'),
      'trackingOptionID2?': type('string'),
      'standardLayout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'paymentsOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .input(
    type({
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'toDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
  )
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
  .input(type({ ReportID: type('string') }))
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
    type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'periods?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeframe?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(
    type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
  )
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
    type({
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'toDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'periods?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeframe?': type("'MONTH' | 'QUARTER' | 'YEAR'"),
      'trackingCategoryID?': type('string'),
      'trackingCategoryID2?': type('string'),
      'trackingOptionID?': type('string'),
      'trackingOptionID2?': type('string'),
      'standardLayout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'paymentsOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'paymentsOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ReportWithRowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
