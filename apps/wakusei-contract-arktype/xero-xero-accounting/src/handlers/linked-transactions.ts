import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLinkedTransactions = os.getLinkedTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLinkedTransactions = os.putLinkedTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLinkedTransactionsLinkedTransactionID =
  os.getLinkedTransactionsLinkedTransactionID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLinkedTransactionsLinkedTransactionID =
  os.postLinkedTransactionsLinkedTransactionID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLinkedTransactionsLinkedTransactionID =
  os.deleteLinkedTransactionsLinkedTransactionID.handler(async ({ input }) => { throw new Error('Not implemented') })
