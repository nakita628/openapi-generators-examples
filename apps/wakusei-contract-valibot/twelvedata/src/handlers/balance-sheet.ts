import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBalanceSheet = os.getBalanceSheet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBalanceSheetConsolidated = os.getBalanceSheetConsolidated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
