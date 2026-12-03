import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBatchPayments = os.getBatchPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBatchPayments = os.postBatchPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBatchPayments = os.putBatchPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBatchPaymentsBatchPaymentID = os.getBatchPaymentsBatchPaymentID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBatchPaymentsBatchPaymentID = os.postBatchPaymentsBatchPaymentID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBatchPaymentsBatchPaymentIDHistory =
  os.getBatchPaymentsBatchPaymentIDHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBatchPaymentsBatchPaymentIDHistory =
  os.putBatchPaymentsBatchPaymentIDHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
