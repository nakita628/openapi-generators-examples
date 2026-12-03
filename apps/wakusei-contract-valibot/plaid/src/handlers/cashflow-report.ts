import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCashflowReportRefresh = os.postCashflowReportRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCashflowReportGet = os.postCashflowReportGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCashflowReportTransactionsGet = os.postCashflowReportTransactionsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCashflowReportInsightsGet = os.postCashflowReportInsightsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
