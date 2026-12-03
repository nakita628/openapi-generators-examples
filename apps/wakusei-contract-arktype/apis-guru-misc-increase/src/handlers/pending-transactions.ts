import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPendingTransactions = os.getPendingTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPendingTransactionsPendingTransactionId =
  os.getPendingTransactionsPendingTransactionId.handler(async ({ input }) => { throw new Error('Not implemented') })
