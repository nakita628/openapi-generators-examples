import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFinancialStatementsBalanceSheet = os.getFinancialStatementsBalanceSheet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFinancialStatementsCashflow = os.getFinancialStatementsCashflow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFinancialStatementsProfitAndLoss = os.getFinancialStatementsProfitAndLoss.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFinancialStatementsTrialBalance = os.getFinancialStatementsTrialBalance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFinancialStatementsContactsRevenue =
  os.getFinancialStatementsContactsRevenue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFinancialStatementsContactsExpense =
  os.getFinancialStatementsContactsExpense.handler(async ({ input }) => { throw new Error('Not implemented') })
