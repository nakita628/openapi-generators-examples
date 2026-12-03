import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1ReportingTransactions = os.getV1ReportingTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ReportingBalances = os.getV1ReportingBalances.handler(async ({ input }) => { throw new Error('Not implemented') })
