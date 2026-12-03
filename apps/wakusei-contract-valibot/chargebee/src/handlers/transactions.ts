import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransactions = os.getTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransactionsTransactionIdReconcile =
  os.postTransactionsTransactionIdReconcile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransactionsTransactionId = os.getTransactionsTransactionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransactionsTransactionIdRefund = os.postTransactionsTransactionIdRefund.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransactionsTransactionIdRecordRefund =
  os.postTransactionsTransactionIdRecordRefund.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransactionsTransactionIdVoid = os.postTransactionsTransactionIdVoid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransactionsCreateAuthorization = os.postTransactionsCreateAuthorization.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransactionsTransactionIdDeleteOfflineTransaction =
  os.postTransactionsTransactionIdDeleteOfflineTransaction.handler(async ({ input }) => { throw new Error('Not implemented') })
