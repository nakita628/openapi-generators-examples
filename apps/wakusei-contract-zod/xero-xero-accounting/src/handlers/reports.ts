import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReportsTenNinetyNine = os.getReportsTenNinetyNine.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsAgedPayablesByContact = os.getReportsAgedPayablesByContact.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportsAgedReceivablesByContact = os.getReportsAgedReceivablesByContact.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportsBalanceSheet = os.getReportsBalanceSheet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsBankSummary = os.getReportsBankSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsReportID = os.getReportsReportID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsBudgetSummary = os.getReportsBudgetSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsExecutiveSummary = os.getReportsExecutiveSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReports = os.getReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsProfitAndLoss = os.getReportsProfitAndLoss.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsTrialBalance = os.getReportsTrialBalance.handler(async ({ input }) => { throw new Error('Not implemented') })
