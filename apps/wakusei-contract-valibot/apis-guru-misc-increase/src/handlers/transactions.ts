import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransactions = os.getTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransactionsTransactionId = os.getTransactionsTransactionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
