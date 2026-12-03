import { os } from '@orpc/server'
import * as v from 'valibot'
import { ReportWithRowsSchema, ReportsSchema } from '../components'

export const getReportsTenNinetyNine = os
  .route({
    method: 'GET',
    path: '/Reports/TenNinetyNine',
    tags: ['Accounting'],
    summary: 'Retrieve reports for 1099',
    successDescription: 'Success - return response of type Reports',
  })
  .input(v.object({ reportYear: v.optional(v.string()) }))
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
    v.object({
      contactId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      fromDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      toDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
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
    v.object({
      contactId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      fromDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      toDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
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
    v.object({
      date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      periods: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      timeframe: v.optional(v.picklist(['MONTH', 'QUARTER', 'YEAR'])),
      trackingOptionID1: v.optional(v.string()),
      trackingOptionID2: v.optional(v.string()),
      standardLayout: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      paymentsOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      fromDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      toDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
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
  .input(v.object({ ReportID: v.string() }))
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
    v.object({
      date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      periods: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      timeframe: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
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
    v.object({
      fromDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      toDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      periods: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      timeframe: v.optional(v.picklist(['MONTH', 'QUARTER', 'YEAR'])),
      trackingCategoryID: v.optional(v.string()),
      trackingCategoryID2: v.optional(v.string()),
      trackingOptionID: v.optional(v.string()),
      trackingOptionID2: v.optional(v.string()),
      standardLayout: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      paymentsOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      paymentsOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ReportWithRowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
