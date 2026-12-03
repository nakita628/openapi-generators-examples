import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIncomeStatement = os.getIncomeStatement.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIncomeStatementConsolidated = os.getIncomeStatementConsolidated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
