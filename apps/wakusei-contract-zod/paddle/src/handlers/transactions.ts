import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransactions = os.getTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransactions = os.postTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransactionsTransactionId = os.getTransactionsTransactionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTransactionsTransactionId = os.patchTransactionsTransactionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransactionsPreview = os.postTransactionsPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransactionsTransactionIdRevise = os.postTransactionsTransactionIdRevise.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTransactionsTransactionIdInvoice = os.getTransactionsTransactionIdInvoice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
